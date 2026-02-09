import React, { useEffect, useState, useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import { load, save } from "../../utils/storage";
import { useNavigate } from "react-router-dom";

export default function EmployerDashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const userEmail = user?.email;

  // ----------------- Profile -----------------
  const [profile, setProfile] = useState(() =>
    load(`wc_employer_profile_${userEmail}`, {
      name: user?.name || "",
      email: user?.email || "",
      avatar: null,
      industry: "",
      location: "",
      phone: "",
    })
  );
  const [editingProfile, setEditingProfile] = useState(false);

  // ----------------- Job Posting -----------------
  const [jobs, setJobs] = useState(() => load(`wc_jobs_${userEmail}`, []));
  const [jobForm, setJobForm] = useState({
    title: "",
    description: "",
    category: "skilled",
    location: "",
    salary: "",
  });
  const [editingJobIndex, setEditingJobIndex] = useState(null);

  // ----------------- Worker Requests -----------------
  const [workerRequests, setWorkerRequests] = useState(() =>
    load(`wc_employee_requests_${userEmail}`, [])
  );

  // ----------------- Available Workers -----------------
  const [availableWorkers, setAvailableWorkers] = useState([]);

  // ----------------- Preview Modal -----------------
  const [previewWorker, setPreviewWorker] = useState(null);

  // ----------------- Load all workers -----------------
  useEffect(() => {
    const allUsers = load("workconnect_users", []);

    // skilled + non-skilled users only
    const workers = allUsers.filter(
      u => u.role === "skilled" || u.role === "nonskilled"
    );

    // emails that already sent requests
    const requestEmails = workerRequests.map(r => r.email);

    const workersWithProfiles = workers
      .filter(w => !requestEmails.includes(w.email))
      .map(w => {
        const profileKey =
          w.role === "skilled"
            ? `wc_skilled_profile_${w.email}`
            : `wc_nonskilled_profile_${w.email}`;

        const workerProfile = load(profileKey, {});

        return {
          ...w,
          ...workerProfile,
        };
      });

    setAvailableWorkers(workersWithProfiles);
  }, [workerRequests]);

  // ----------------- Persist data -----------------
  useEffect(() => save(`wc_employer_profile_${userEmail}`, profile), [profile]);
  useEffect(() => save(`wc_jobs_${userEmail}`, jobs), [jobs]);
  useEffect(() => save(`wc_employee_requests_${userEmail}`, workerRequests), [workerRequests]);

  // ----------------- Handlers -----------------
  const toggleProfileEdit = () => setEditingProfile(!editingProfile);

  const handleJobFormChange = (e) =>
    setJobForm({ ...jobForm, [e.target.name]: e.target.value });

  const addJob = () => {
    if (!jobForm.title || !jobForm.description) return alert("Fill title and description");
    const newJobs = [...jobs, { ...jobForm, id: Date.now() }];
    setJobs(newJobs);
    setJobForm({ title: "", description: "", category: "skilled", location: "", salary: "" });
  };

  const editJob = (index) => {
    setEditingJobIndex(index);
    setJobForm(jobs[index]);
  };

  const updateJob = () => {
    const updatedJobs = [...jobs];
    updatedJobs[editingJobIndex] = { ...jobForm, id: jobs[editingJobIndex].id };
    setJobs(updatedJobs);
    setEditingJobIndex(null);
    setJobForm({ title: "", description: "", category: "skilled", location: "", salary: "" });
  };

  const deleteJob = (index) => setJobs(jobs.filter((_, i) => i !== index));

  const acceptWorkerRequest = (worker) => {
    setWorkerRequests(prev => prev.filter(w => w.email !== worker.email));
    alert(`Accepted request from ${worker.name}`);
  };

  const rejectWorkerRequest = (worker) => {
    setWorkerRequests(prev => prev.filter(w => w.email !== worker.email));
  };

  const sendRequestToWorker = (worker) => {
    const key = `wc_worker_requests_${worker.email}`;
    const existing = load(key, []);

    if (!existing.find(w => w.email === userEmail)) {
      existing.push({
        email: userEmail,
        name: profile.name,
        industry: profile.industry,
        location: profile.location,
        phone: profile.phone,
      });
      save(key, existing);
      alert(`Request sent to ${worker.name}`);
    }
  };

  const openChatWithWorker = (worker) => {
    localStorage.setItem("chat_with", JSON.stringify(worker));
    navigate("/chat");
  };

  // ----------------- Render -----------------
  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-8">

      {/* Profile */}
     <div className="bg-gradient-to-br from-white to-blue-50 rounded-3xl shadow-xl p-8 flex flex-col items-center space-y-5 text-center relative overflow-hidden">
  {/* Decorative overlay */}
  <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-r from-blue-200 to-indigo-300 opacity-20 rounded-t-3xl pointer-events-none"></div>

  {/* Avatar */}
  <div className="w-32 h-32 rounded-full bg-gray-200 shadow-lg flex items-center justify-center overflow-hidden ring-4 ring-blue-200">
    {profile.avatar ? (
      <img src={profile.avatar} className="w-full h-full object-cover" />
    ) : (
      <FaUserCircle className="text-gray-400 text-7xl" />
    )}
  </div>

  {/* Upload label */}
  <label className="text-sm text-blue-700 font-medium cursor-pointer hover:underline transition">
    Upload photo
    <input type="file" className="hidden" onChange={e => {
      const f = e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = () => setProfile({ ...profile, avatar: r.result });
      r.readAsDataURL(f);
    }} />
  </label>

  {/* Input fields */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-md">
    {[
      { placeholder: "Full Name", value: profile.name, key: "name" },
      { placeholder: "Email", value: profile.email, readOnly: true, key: "email" },
      { placeholder: "Industry", value: profile.industry, key: "industry" },
      { placeholder: "Location", value: profile.location, key: "location" },
      { placeholder: "Phone", value: profile.phone, key: "phone" },
    ].map((field) => (
      <input
        key={field.key}
        placeholder={field.placeholder}
        value={field.value}
        readOnly={field.readOnly || !editingProfile}
        disabled={!editingProfile && !field.readOnly}
        onChange={e => setProfile({ ...profile, [field.key]: e.target.value })}
        className={`rounded-xl px-4 py-2 shadow-inner focus:ring-2 focus:ring-blue-300 focus:outline-none transition placeholder-gray-400 ${
          field.readOnly ? "bg-gray-100 cursor-not-allowed" : "bg-white"
        }`}
      />
    ))}
  </div>

  {/* Button */}
  <button
    className="mt-4 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300"
    onClick={toggleProfileEdit}
  >
    {editingProfile ? "Save Profile" : "Edit Profile"}
  </button>
</div>


      {/* Job Posting */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-3">Post a Job</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input name="title" placeholder="Job Title" value={jobForm.title} onChange={handleJobFormChange} className="border rounded-lg px-3 py-2" />
          <input name="location" placeholder="Location" value={jobForm.location} onChange={handleJobFormChange} className="border rounded-lg px-3 py-2" />
          <select name="category" value={jobForm.category} onChange={handleJobFormChange} className="border rounded-lg px-3 py-2">
            <option value="skilled">Skilled</option>
            <option value="nonskilled">Non-Skilled</option>
          </select>
          <input name="salary" placeholder="Salary" value={jobForm.salary} onChange={handleJobFormChange} className="border rounded-lg px-3 py-2" />
          <textarea name="description" placeholder="Description" value={jobForm.description} onChange={handleJobFormChange} className="border rounded-lg px-3 py-2 md:col-span-2"></textarea>
        </div>
        <button className="mt-3 bg-green-600 text-white px-6 py-2 rounded-full" onClick={editingJobIndex === null ? addJob : updateJob}>
          {editingJobIndex === null ? "Add Job" : "Update Job"}
        </button>

        {/* Existing Jobs */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Your Jobs</h3>
          {jobs.length === 0 ? <p className="text-gray-500">No jobs posted yet.</p> :
            jobs.map((job, idx) => (
              <div key={job.id} className="border p-3 rounded flex justify-between items-center mb-2">
                <div>
                  <h4 className="font-semibold">{job.title}</h4>
                  <p className="text-sm text-gray-500">{job.category} • {job.location} • {job.salary}</p>
                  <p className="text-sm">{job.description}</p>
                </div>
                <div className="flex gap-2">
                  <button className="bg-yellow-400 text-white px-3 py-1 rounded" onClick={() => editJob(idx)}>Edit</button>
                  <button className="bg-red-600 text-white px-3 py-1 rounded" onClick={() => deleteJob(idx)}>Delete</button>
                </div>
              </div>
            ))
          }
        </div>
      </div>

      {/* Worker Requests */}
      {/* Worker Requests */}
<div className="bg-white rounded-2xl shadow-md p-6">
  <h2 className="text-xl font-semibold mb-4">Worker Requests</h2>
  {workerRequests.length === 0 ? (
    <p className="text-gray-500">No worker requests.</p>
  ) : (
    <div className="flex space-x-6 overflow-x-auto py-2">
      {workerRequests.map((worker) => (
        <div key={worker.email} className="border rounded-lg p-4 shadow-md min-w-[280px] flex flex-col justify-between">
          {/* Worker Info */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-14 h-14 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
              {worker.avatar ? (
                <img src={worker.avatar} className="w-full h-full object-cover" />
              ) : (
                <FaUserCircle className="text-gray-400 w-full h-full" />
              )}
            </div>
            <div>
              <h3 className="font-semibold">{worker.name}</h3>
              <p className="text-sm text-gray-500">{worker.role} • {worker.email}</p>
            </div>
          </div>

          {/* Worker Details */}
          <p className="text-sm text-gray-600 mb-3">
            Phone: {worker.phone || "N/A"} <br />
            Skills: {worker.skills?.join(", ") || "N/A"} <br />
            Availability: {worker.availability || "N/A"}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              className="bg-green-600 text-white px-3 py-1 rounded"
              onClick={() => acceptWorkerRequest(worker)}
            >
              Accept
            </button>
            <button
              className="bg-red-600 text-white px-3 py-1 rounded"
              onClick={() => rejectWorkerRequest(worker)}
            >
              Reject
            </button>
            <button
              className="bg-blue-600 text-white px-3 py-1 rounded"
              onClick={() => openChatWithWorker(worker)}
            >
              Chat
            </button>
            <button
            className="bg-gray-300 text-gray-800 px-3 py-1 rounded"
            onClick={() => setPreviewWorker(worker)}
          >
            View
          </button>
          </div>
        </div>
      ))}
    </div>
  )}
</div>


      {/* Available Workers */}
    
<div className="bg-white rounded-2xl shadow-md p-6">
  <h2 className="text-xl font-semibold mb-3">Available Workers</h2>
  {availableWorkers.length === 0 ? (
    <p className="text-gray-500">No available workers.</p>
  ) : (
    availableWorkers.map(worker => (
      <div
        key={worker.email}
        className="border p-3 rounded flex justify-between items-center mb-2"
      >
        <div>
          <h3 className="font-semibold">{worker.name}</h3>
          <p className="text-sm">
            {worker.role} • {worker.availability || "Available"}
          </p>
          {worker.skills && (
            <p className="text-xs text-gray-500">
              Skills: {worker.skills.join(", ")}
            </p>
          )}
        </div>
        <div className="flex gap-2">
          <button
            className="bg-gray-300 text-gray-800 px-3 py-1 rounded"
            onClick={() => setPreviewWorker(worker)}
          >
            View
          </button>
          <button
            className="bg-blue-600 text-white px-3 py-1 rounded"
            onClick={() => sendRequestToWorker(worker)}
          >
            Send Request
          </button>
          <button
            className="bg-purple-600 text-white px-3 py-1 rounded"
            onClick={() => openChatWithWorker(worker)}
          >
            Chat
          </button>
        </div>
      </div>
    ))
  )}
</div>


    {/* Preview Worker Modal */}
{previewWorker && (
  <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
    <div className="bg-white rounded-2xl shadow-lg max-w-md w-full relative overflow-hidden">
      {/* Close button */}
      <button
        className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        onClick={() => setPreviewWorker(null)}
      >
        X
      </button>

      {/* Profile Header */}
      <div className="bg-blue-100 p-6 flex flex-col items-center">
       <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-md relative">
  {previewWorker.avatar ? (
    <img
      src={previewWorker.avatar}
      alt={previewWorker.name}
      className="w-full h-full object-cover"
    />
  ) : (
    <FaUserCircle className="absolute inset-0 w-full h-full text-gray-400" />
  )}
</div>
        <h2 className="text-2xl font-bold mt-4">{previewWorker.name}</h2>
        <p className="text-gray-600">{previewWorker.role}</p>
        <p className="text-gray-500 text-sm">{previewWorker.availability || "Available"}</p>
      </div>

      {/* Profile Details */}
      <div className="p-6 space-y-3">
        <p><strong>Email:</strong> {previewWorker.email}</p>
        <p><strong>Phone:</strong> {previewWorker.phone}</p>
        {previewWorker.skills && (
          <p><strong>Skills:</strong> {previewWorker.skills.join(", ")}</p>
        )}
        {previewWorker.location && (
          <p><strong>Location:</strong> {previewWorker.location}</p>
        )}
        {previewWorker.industry && (
          <p><strong>Industry:</strong> {previewWorker.industry}</p>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-4 justify-center">
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700"
            onClick={() => sendRequestToWorker(previewWorker)}
          >
            Send Request
          </button>
          <button
            className="bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700"
            onClick={() => { openChatWithWorker(previewWorker); setPreviewWorker(null); }}
          >
            Chat
          </button>
        </div>
      </div>
    </div>
  </div>
)}

  
    </div>
  );
}
