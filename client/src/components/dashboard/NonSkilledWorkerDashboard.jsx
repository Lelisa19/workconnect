import React, { useState, useEffect, useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { load, save, loadAllUsers, loadAllJobs } from "../../utils/storage";

export default function NonSkilledWorkerDashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const userEmail = user?.email;

  // ---------- Preview Employer Modal ----------
  const [previewEmployer, setPreviewEmployer] = useState(null);

  // ---------- Profile ----------
  const [profile, setProfile] = useState(() =>
    load(`wc_nonskilled_profile_${userEmail}`, {
      name: user?.name || "",
      email: user?.email || "",
      avatar: null,
      availability: "Available",
      radius: "Local",
      phone: "",
    })
  );
  const [editing, setEditing] = useState(false);

  // ---------- Jobs ----------
  const [availableJobs, setAvailableJobs] = useState([]);
  const [acceptedJobs, setAcceptedJobs] = useState(() =>
    load(`wc_nonskilled_jobs_${userEmail}`, [])
  );

  // ---------- Employers ----------
  const [availableEmployers, setAvailableEmployers] = useState([]);
  const [employerRequests, setEmployerRequests] = useState(() =>
    load(`wc_employer_requests_${userEmail}`, [])
  ); // Requests FROM employers
  const [sentRequests, setSentRequests] = useState(() =>
    load(`wc_sent_requests_${userEmail}`, [])
  ); // Requests worker sent

  // ---------- Load all employers and jobs ----------
  useEffect(() => {
    const allJobs = loadAllJobs() || [];
    setAvailableJobs(allJobs);

    const allUsers = loadAllUsers() || [];
    const employers = allUsers.filter(u => u.role === "employer" && u.email !== userEmail);

    // Show all registered employers in Available Employers
    setAvailableEmployers(employers);
  }, [userEmail]);

  // ---------- Persist ----------
  useEffect(() => save(`wc_nonskilled_profile_${userEmail}`, profile), [profile]);
  useEffect(() => save(`wc_nonskilled_jobs_${userEmail}`, acceptedJobs), [acceptedJobs]);
  useEffect(() => save(`wc_employer_requests_${userEmail}`, employerRequests), [employerRequests]);
  useEffect(() => save(`wc_sent_requests_${userEmail}`, sentRequests), [sentRequests]);

  // ---------- Handlers ----------
  const toggleProfileEdit = () => setEditing(!editing);

  const sendRequestForJob = (job) => {
    const key = `wc_job_requests_${job.id}`;
    const existing = load(key, []);
    if (!existing.find(r => r.email === userEmail)) {
      existing.push({
        email: userEmail,
        name: profile.name,
        phone: profile.phone,
        availability: profile.availability,
        status: "Pending",
      });
      save(key, existing);
      setSentRequests([...sentRequests, job]);
      alert(`Request sent to ${job.company}`);
    }
  };

  // ---------- Worker sends request to employer ----------
  const sendRequestToEmployer = (employer) => {
    // Check if already sent
    if (!sentRequests.find(r => r.email === employer.email)) {
      // Save request in employer dashboard
      const key = `wc_employee_requests_${employer.email}`; // Employer stores incoming requests from workers
      const existing = load(key, []);
      if (!existing.find(w => w.email === userEmail)) {
        existing.push({
          email: userEmail,
          name: profile.name,
          phone: profile.phone,
          availability: profile.availability,
        });
        save(key, existing);
        setSentRequests([...sentRequests, employer]);
        alert(`Request sent to ${employer.name}`);
      }
    }
  };

  // ---------- Worker receives requests from employers ----------
  const acceptEmployerRequest = (employerRequest) => {
    setEmployerRequests(prev => prev.filter(e => e.email !== employerRequest.email));
    alert(`Accepted request from ${employerRequest.name}`);
  };

  const rejectEmployerRequest = (employerRequest) => {
    setEmployerRequests(prev => prev.filter(e => e.email !== employerRequest.email));
  };

  const openChatWithEmployer = (employer) => {
    localStorage.setItem("chat_with", JSON.stringify(employer));
    navigate("/chat");
  };

  const viewProfile = (employer) => setPreviewEmployer(employer);

  // ---------- Render ----------
  return (
    <div className="min-h-screen p-6 bg-slate-50 space-y-6">

      {/* -------- Profile -------- */}
      <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-xl p-8 flex flex-col items-center space-y-5 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-r from-blue-200 to-indigo-300 opacity-20 rounded-t-3xl pointer-events-none"></div>

        <div className="w-32 h-32 rounded-full bg-gray-200 shadow-lg flex items-center justify-center overflow-hidden ring-4 ring-blue-200">
          {profile.avatar ? <img src={profile.avatar} className="w-full h-full object-cover" /> : <FaUserCircle className="text-gray-400 text-7xl" />}
        </div>

        <label className="text-sm text-blue-700 font-medium cursor-pointer hover:underline transition">
          Upload photo
          <input
            type="file"
            className="hidden"
            onChange={e => {
              const f = e.target.files[0]; if (!f) return;
              const r = new FileReader();
              r.onload = () => setProfile({ ...profile, avatar: r.result });
              r.readAsDataURL(f);
            }}
          />
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">
          {[
            { placeholder: "Full Name", value: profile.name, key: "name" },
            { placeholder: "Email", value: profile.email, readOnly: true, key: "email" },
            { placeholder: "Phone", value: profile.phone, key: "phone" },
            { placeholder: "Availability", value: profile.availability, key: "availability", isSelect: true, options: ["Available", "Busy", "Away"] },
            { placeholder: "Radius", value: profile.radius, key: "radius", isSelect: true, options: ["Local", "Regional", "National"] },
          ].map(field => field.isSelect ? (
            <select
              key={field.key}
              value={field.value}
              disabled={!editing}
              onChange={e => setProfile({ ...profile, [field.key]: e.target.value })}
              className="rounded-xl px-4 py-2 shadow-inner focus:ring-2 focus:ring-blue-300 focus:outline-none transition bg-white"
            >
              {field.options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          ) : (
            <input
              key={field.key}
              placeholder={field.placeholder}
              value={field.value}
              readOnly={field.readOnly || !editing}
              disabled={!editing && !field.readOnly}
              onChange={e => setProfile({ ...profile, [field.key]: e.target.value })}
              className={`rounded-xl px-4 py-2 shadow-inner focus:ring-2 focus:ring-blue-300 focus:outline-none transition placeholder-gray-400 ${field.readOnly ? "bg-gray-100 cursor-not-allowed" : "bg-white"}`}
            />
          ))}
        </div>

        <button
          className="mt-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
          onClick={toggleProfileEdit}
        >
          {editing ? "Save Profile" : "Edit Profile"}
        </button>
      </div>

      {/* -------- Employer Requests (Incoming) -------- */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-3">Requests from Employers</h2>
        {employerRequests.length === 0 ? <p>No requests from employers.</p> :
          employerRequests.map(emp => (
            <div key={emp.email} className="border rounded-lg p-4 mb-3 shadow bg-gray-50">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                  {emp.avatar ? <img src={emp.avatar} className="w-full h-full object-cover"/> : <FaUserCircle className="w-full h-full text-gray-400"/>}
                </div>
                <h3 className="font-semibold">{emp.name}</h3>
              </div>
              <p className="text-sm text-gray-500 mb-2">{emp.industry} • {emp.location}</p>
              <div className="flex gap-2">
                <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => acceptEmployerRequest(emp)}>Accept</button>
                <button className="bg-red-600 text-white px-3 py-1 rounded" onClick={() => rejectEmployerRequest(emp)}>Reject</button>
                <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer(emp)}>Chat</button>
              </div>
            </div>
          ))
        }
      </div>

      {/* -------- Available Employers, Jobs, Accepted Jobs -------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Available Employers */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Available Employers</h2>
          {availableEmployers.length === 0 ? <p>No available employers.</p> :
            availableEmployers.map(emp => (
              <div key={emp.email} className="border rounded-lg p-4 mb-3 shadow bg-gray-50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                    {emp.avatar ? <img src={emp.avatar} className="w-full h-full object-cover"/> : <FaUserCircle className="w-full h-full text-gray-400"/>}
                  </div>
                  <h3 className="font-semibold">{emp.name}</h3>
                </div>
                <p className="text-sm text-gray-500 mb-2">{emp.industry} • {emp.location}</p>
                <div className="flex gap-2">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => sendRequestToEmployer(emp)}>Send Request</button>
                  <button className="bg-blue-400 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer(emp)}>Chat</button>
                  <button className="bg-gray-600 text-white px-3 py-1 rounded" onClick={() => viewProfile(emp)}>View Profile</button>
                </div>
              </div>
            ))
          }
        </div>

        {/* Available Jobs */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Available Jobs</h2>
          {availableJobs.length === 0 ? <p>No available jobs.</p> :
            availableJobs.map(job => (
              <div key={job.id} className="border rounded-lg p-4 mb-3 shadow bg-gray-50">
                <p className="font-semibold">{job.title}</p>
                <p className="text-sm">{job.company} • {job.location} • {job.salary}</p>
                <div className="flex gap-2 mt-2">
                  <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => sendRequestForJob(job)}>Send Request</button>
                  <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer({name: job.company, email: job.companyEmail})}>Chat</button>
                </div>
              </div>
            ))
          }
        </div>

        {/* Accepted Jobs */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Accepted Jobs</h2>
          {acceptedJobs.length === 0 ? <p>No accepted jobs.</p> :
            acceptedJobs.map(job => (
              <div key={job.id} className="border rounded-lg p-4 mb-3 shadow bg-gray-50 flex justify-between items-center">
                <p className="font-semibold">{job.title}</p>
                <span className="text-green-700 px-2 py-1 bg-green-100 rounded-full">{job.status}</span>
              </div>
            ))
          }
        </div>
      </div>

      {/* -------- Preview Employer Modal (unchanged) -------- */}
      {previewEmployer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full relative overflow-hidden">
            <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-700" onClick={() => setPreviewEmployer(null)}>✕</button>

            <div className="bg-blue-100 p-6 flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-md relative">
                {previewEmployer.avatar ? <img src={previewEmployer.avatar} alt={previewEmployer.name} className="w-full h-full object-cover" /> : <FaUserCircle className="absolute inset-0 w-full h-full text-gray-400" />}
              </div>
              <h2 className="text-2xl font-bold mt-4">{previewEmployer.name}</h2>
              <p className="text-gray-600">{previewEmployer.role || "Employer"}</p>
              <p className="text-gray-500 text-sm">{previewEmployer.location || "Location N/A"}</p>
            </div>

            <div className="p-6 space-y-3">
              <p><strong>Email:</strong> {previewEmployer.email}</p>
              <p><strong>Phone:</strong> {previewEmployer.phone || "N/A"}</p>
              {previewEmployer.industry && <p><strong>Industry:</strong> {previewEmployer.industry}</p>}
              {previewEmployer.companyName && <p><strong>Company:</strong> {previewEmployer.companyName}</p>}
              {previewEmployer.description && <p><strong>Description:</strong> {previewEmployer.description}</p>}

              <div className="flex gap-3 mt-4 justify-center">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700" onClick={() => { sendRequestToEmployer(previewEmployer); setPreviewEmployer(null); }}>Send Request</button>
                <button className="bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700" onClick={() => { openChatWithEmployer(previewEmployer); setPreviewEmployer(null); }}>Chat</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
