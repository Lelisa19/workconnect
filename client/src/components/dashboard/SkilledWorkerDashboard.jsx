import React, { useState, useEffect, useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { load, save, loadAllUsers, loadAllJobs } from "../../utils/storage";

export default function SkilledWorkerDashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const userEmail = user?.email;

  // ---------- Preview Employer Modal ----------
  const [previewEmployer, setPreviewEmployer] = useState(null);

  // ---------- Profile ----------
  const [profile, setProfile] = useState({
    name: user?.name || "",
    email: user?.email || "",
    avatar: null,
    phone: "",
    skills: [],
    availability: "Available",
    radius: "Local",
    title: "",
    experience: "",
    desc: "",
  });

  const [editing, setEditing] = useState(false);

  // ---------- Jobs ----------
  const [availableJobs, setAvailableJobs] = useState([]);
  const [acceptedJobs, setAcceptedJobs] = useState(() =>
    load(`wc_skilled_jobs_${userEmail}`, [])
  );
  const [jobSearch, setJobSearch] = useState("");

  // ---------- Employers ----------
  const [availableEmployers, setAvailableEmployers] = useState([]);
  const [employerRequests, setEmployerRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState(() =>
    load(`wc_sent_requests_${userEmail}`, [])
  );
  const [employerSearch, setEmployerSearch] = useState("");

  // ---------- GLOBAL REQUESTS ----------
  const [allRequests, setAllRequests] = useState(() =>
    load("wc_requests", [])
  );

  // ---------- Load data ----------
  useEffect(() => {
    const allJobs = loadAllJobs();
    const skilledJobs = allJobs.filter(j => j.category === "skilled");
    setAvailableJobs(skilledJobs);

    const allUsers = loadAllUsers();
    const employers = allUsers.filter(u => u.role === "employer");

    
  const requests = allRequests.filter(
    r => 
      r.toEmail === userEmail &&      // current employer
      r.toRole === "employer" &&      // requests to employer
      r.fromRole === "worker" &&      // from any worker, skilled or non-skilled
      r.status === "pending"
  );
  
  // Optional: normalize fields from both skilled/non-skilled workers
  const normalized = requests.map(r => ({
    id: r.id,
    fromEmail: r.fromEmail,
    name: r.name || r.fromEmail,
    avatar: r.avatar || null,
    phone: r.phone || "",
    skills: r.skills || [],
    availability: r.availability || "N/A",
    role: r.workerType || "Worker", // skilled / non-skilled if stored
  }));

  setWorkerRequests(normalized);
}, [allRequests, userEmail]);

  // ---------- Persist ----------
  useEffect(() => save(`wc_skilled_profile_${userEmail}`, profile), [profile]);
  useEffect(() => save(`wc_skilled_jobs_${userEmail}`, acceptedJobs), [acceptedJobs]);
  useEffect(() => save(`wc_sent_requests_${userEmail}`, sentRequests), [sentRequests]);
  useEffect(() => save("wc_requests", allRequests), [allRequests]);

  // ---------- Handlers ----------
  const toggleProfileEdit = () => setEditing(!editing);

  const acceptJob = (job) => {
    if (!acceptedJobs.find(j => j.id === job.id)) {
      setAcceptedJobs([...acceptedJobs, { ...job, status: "Accepted" }]);
    }
  };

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
      alert(`Request sent to ${job.company || "Employer"}`);
    }
  };

  const sendRequestToEmployer = (emp) => {
    const request = {
      id: Date.now(),
      fromEmail: userEmail,
      fromRole: "worker",
      toEmail: emp.email,
      toRole: "employer",
      status: "pending",
      createdAt: new Date(),
    };
    setAllRequests(prev => [...prev, request]);
    setSentRequests(prev => [...prev, emp]);
  };

  const acceptEmployerRequest = (req) => {
    setAllRequests(prev =>
      prev.map(r => (r.id === req.id ? { ...r, status: "accepted" } : r))
    );
    alert(`Accepted request from ${req.fromEmail}`);
  };

  const rejectEmployerRequest = (req) => {
    setAllRequests(prev =>
      prev.map(r => (r.id === req.id ? { ...r, status: "rejected" } : r))
    );
  };

  const openChatWithEmployer = (employer) => {
    localStorage.setItem("chat_with", JSON.stringify(employer));
    navigate("/chat");
  };

  const viewProfile = (employer) => setPreviewEmployer(employer);

  // ---------- Filtered lists ----------
  const filteredJobs = availableJobs.filter(j =>
    j.title.toLowerCase().includes(jobSearch.toLowerCase()) ||
    j.company.toLowerCase().includes(jobSearch.toLowerCase())
  );

  const filteredEmployers = availableEmployers.filter(e =>
    e.name.toLowerCase().includes(employerSearch.toLowerCase()) ||
    e.industry?.toLowerCase().includes(employerSearch.toLowerCase())
  );

  // ---------- Render ----------
  return (
    <div className="min-h-screen p-6 bg-slate-50 space-y-6">

      {/* -------- Profile -------- */}
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-200 to-zinc-300 py-10 flex justify-center">
        <div className="w-full max-w-4xl bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/40">

          {/* Cover Gradient */}
          <div className="relative h-48 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 rounded-t-3xl"></div>

          {/* Avatar & Info */}
          <div className="relative flex flex-col items-center -mt-20 px-6">
            {/* Avatar & Camera Upload */}
<div className="relative">
  <div className="w-36 h-36 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gray-200">
    {profile.avatar ? (
      <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
    ) : (
      <FaUserCircle className="text-gray-400 text-8xl w-full h-full" />
    )}
  </div>

  {/* Camera Icon */}
  <label
    className={`absolute bottom-0 right-0 bg-black/70 text-white p-2 rounded-full cursor-pointer hover:scale-110 transition transform ${
      editing ? "block" : "hidden"
    }`}
    title="Change profile picture"
  >
    <input
      type="file"
      className="hidden"
      accept="image/*"
      onChange={(e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => setProfile({ ...profile, avatar: reader.result });
        reader.readAsDataURL(file);
      }}
    />
    📷
  </label>
</div>
            {/* Name & Email */}
            <h1 className="mt-4 text-3xl font-bold text-gray-800 text-center">
              {profile.name || "Full Name"}
            </h1>
            <p className="text-gray-600 text-center mt-1">
              {profile.email || "Email Address"}
            </p>

            {/* Editable Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-6">
              <input
                placeholder="Phone"
                value={profile.phone || ""}
                readOnly={!editing}
                onChange={e => setProfile({ ...profile, phone: e.target.value })}
                className="rounded-xl px-4 py-3 shadow-inner focus:ring-2 focus:ring-blue-300 focus:outline-none transition bg-white"
              />
              <input
                placeholder="Job Title"
                value={profile.title || ""}
                readOnly={!editing}
                onChange={e => setProfile({ ...profile, title: e.target.value })}
                className="rounded-xl px-4 py-3 shadow-inner focus:ring-2 focus:ring-blue-300 focus:outline-none transition bg-white"
              />
              <input
                placeholder="Experience (years)"
                value={profile.experience || ""}
                readOnly={!editing}
                onChange={e => setProfile({ ...profile, experience: e.target.value })}
                className="rounded-xl px-4 py-3 shadow-inner focus:ring-2 focus:ring-blue-300 focus:outline-none transition bg-white"
              />
              <select
                value={profile.availability}
                disabled={!editing}
                onChange={e => setProfile({ ...profile, availability: e.target.value })}
                className="rounded-xl px-4 py-3 shadow-inner focus:ring-2 focus:ring-blue-300 focus:outline-none transition bg-white"
              >
                {["Available", "Busy", "Away"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <select
                value={profile.radius}
                disabled={!editing}
                onChange={e => setProfile({ ...profile, radius: e.target.value })}
                className="rounded-xl px-4 py-3 shadow-inner focus:ring-2 focus:ring-blue-300 focus:outline-none transition bg-white"
              >
                {["Local", "Regional", "National"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <input
                placeholder="Skills (comma separated)"
                value={profile.skills?.join(", ") || ""}
                readOnly={!editing}
                onChange={e => setProfile({ ...profile, skills: e.target.value.split(",").map(s => s.trim()) })}
                className="rounded-xl px-4 py-3 shadow-inner focus:ring-2 focus:ring-blue-300 focus:outline-none transition bg-white"
              />
            </div>

            {/* About Section */}
            <div className="w-full mt-6">
              <h3 className="font-semibold text-lg mb-3 text-gray-700">About Me</h3>
              <textarea
                placeholder="Write about your experience, skills, and career goals..."
                value={profile.desc || ""}
                readOnly={!editing}
                onChange={e => setProfile({ ...profile, desc: e.target.value })}
                className="w-full rounded-2xl p-4 bg-white/80 border border-gray-300 focus:ring-2 focus:ring-blue-300 focus:outline-none transition"
              />
            </div>

            {/* Edit / Save Button */}
            <button
              className="mt-6 mb-10 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-10 py-3 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition duration-300"
              onClick={toggleProfileEdit}
            >
              {editing ? "Save Profile" : "Edit Profile"}
            </button>
          </div>
        </div>
      </div>

      
  
   {/* -------- Sections -------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Employer Requests */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Employer Requests</h2>
          {employerRequests.length === 0 ? <p>No requests.</p> :
            employerRequests.map(emp => {
              const status = allRequests.find(r => r.id === emp.id)?.status;
              const bgClass = status === "accepted" ? "bg-green-50" :
                              status === "rejected" ? "bg-red-50" : "bg-gray-50";
              return (
                <div key={emp.fromEmail} className={`border rounded-lg p-4 mb-3 shadow ${bgClass}`}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                      {emp.avatar ? <img src={emp.avatar} className="w-full h-full object-cover" /> : <FaUserCircle className="w-full h-full text-gray-400" />}
                    </div>
                    <h3 className="font-semibold">{emp.name || emp.fromEmail}</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">{emp.industry || "N/A"} • {emp.location || "N/A"}</p>
                  <div className="flex gap-2 mb-2">
                    <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => acceptEmployerRequest(emp)}>Accept</button>
                    <button className="bg-red-600 text-white px-3 py-1 rounded" onClick={() => rejectEmployerRequest(emp)}>Reject</button>
                  </div>
                  <div className="flex gap-2">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer(emp)}>Chat</button>
                    <button className="bg-gray-600 text-white px-3 py-1 rounded" onClick={() => viewProfile(emp)}>View Profile</button>
                  </div>
                </div>
              );
            })
          }
        </div>

        {/* Available Jobs with search */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Available Jobs</h2>
          <input
            type="text"
            placeholder="Search jobs..."
            value={jobSearch}
            onChange={e => setJobSearch(e.target.value)}
            className="w-full mb-4 px-4 py-2 rounded-xl shadow-inner border focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          {filteredJobs.length === 0 ? <p>No available jobs.</p> :
            filteredJobs.map(job => (
              <div key={job.id} className="border rounded-lg p-4 mb-3 shadow bg-gray-50">
                <p className="font-semibold">{job.title}</p>
                <p className="text-sm">{job.company || "Employer"} • {job.location || "N/A"} • {job.salary || "N/A"}</p>
                <div className="flex gap-2 mt-2">
                  <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => sendRequestForJob(job)}>Send Request</button>
                  <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer({ name: job.company, email: job.companyEmail })}>Chat</button>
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

        {/* Available Employers with search */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-3">Available Employers</h2>
          <input
            type="text"
            placeholder="Search employers..."
            value={employerSearch}
            onChange={e => setEmployerSearch(e.target.value)}
            className="w-full mb-4 px-4 py-2 rounded-xl shadow-inner border focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
          {filteredEmployers.length === 0 ? <p>No available employers.</p> :
            filteredEmployers.map(emp => (
              <div key={emp.email} className="border rounded-lg p-4 mb-3 shadow bg-gray-50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                    {emp.avatar ? <img src={emp.avatar} className="w-full h-full object-cover" /> : <FaUserCircle className="w-full h-full text-gray-400" />}
                  </div>
                  <h3 className="font-semibold">{emp.name}</h3>
                </div>
                <p className="text-sm text-gray-500 mb-2">{emp.industry || "N/A"} • {emp.location || "N/A"}</p>
                <div className="flex gap-2">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => sendRequestToEmployer(emp)}>Send Request</button>
                  <button className="bg-blue-400 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer(emp)}>Chat</button>
                  <button className="bg-gray-600 text-white px-3 py-1 rounded" onClick={() => viewProfile(emp)}>View Profile</button>
                </div>
              </div>
            ))
          }
        </div>
      </div>

      {/* -------- Preview Employer Modal -------- */}
      {previewEmployer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full relative overflow-hidden">
            <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-700" onClick={() => setPreviewEmployer(null)}>✕</button>

            <div className="bg-blue-100 p-6 flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-md relative">
                {previewEmployer.avatar ? <img src={previewEmployer.avatar} alt={previewEmployer.name} className="w-full h-full object-cover" /> : <FaUserCircle className="absolute inset-0 w-full h-full text-gray-400" />}
              </div>
              <h2 className="text-2xl font-bold mt-4">{previewEmployer.name || previewEmployer.email}</h2>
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