import React, { useEffect, useState, useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../../services/api.js";

export default function EmployerDashboard() {
  const { user, token, selectedJobId } = useContext(AuthContext);
  const navigate = useNavigate();
  const userEmail = user?.email;

  // ---------------- Profile -----------------
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    avatar: null,
    cover: null,
    industry: "",
    location: "",
    phone: "",
    desc: "",
    website: "",
    founded: "",
    size: "",
  });
  const [editingProfile, setEditingProfile] = useState(false);

  // ---------------- Jobs -----------------
  const [jobs, setJobs] = useState([]);
  const [jobForm, setJobForm] = useState({
    title: "",
    description: "",
    category: "skilled",
    location: "",
    salary: "",
  });
  const [editingJobIndex, setEditingJobIndex] = useState(null);

  // ---------------- Worker Requests -----------------
  const [workerRequests, setWorkerRequests] = useState([]);

  // ---------------- Available Workers -----------------
  const [availableWorkers, setAvailableWorkers] = useState([]);
  const [workerSearch, setWorkerSearch] = useState("");
  const [previewWorker, setPreviewWorker] = useState(null);
  // ---------------- Fetch Data -----------------
  useEffect(() => {
  if (!userEmail) return;

  const fetchData = async () => {
    try {
      console.log("Fetching worker requests for user:", userEmail);

      const encodedEmail = encodeURIComponent(userEmail);

      const profileRes = await api.get(`/employer/profile/${encodedEmail}`);
      if (profileRes.data) setProfile(profileRes.data);

      // load jobs posted by this employer
      // load jobs posted by this employer
      const jobsRes = await api.get(`/jobs?employerEmail=${encodedEmail}`);
      setJobs(Array.isArray(jobsRes.data) ? jobsRes.data : []);

      // fetch requests where this employer is the receiver
      const reqRes = await api.get(`/requests`);
      console.log("reqRes.data:", reqRes.data);
      const filtered = Array.isArray(reqRes.data)
        ? reqRes.data.filter(r => r.receiver._id === user._id && r.type === "worker-to-employer")
        : [];
      console.log("filtered worker requests:", filtered);
      setWorkerRequests(filtered);
    } catch (error) {
      console.error("Error fetching employer data:", error);
    }
  };

  fetchData();
}, [userEmail]);
  // ---------------- Fetch Available Workers -----------------
  useEffect(() => {
    async function fetchWorkers() {
      try {
        const res = await api.get("/workers");
        console.log("Workers fetched:", res.data);
        setAvailableWorkers(res.data);
      } catch (err) {
        console.error("Error fetching workers:", err);
      }
    }
    fetchWorkers();
  }, []);

  // ---------------- Displayed Workers (with optional search) -----------------
  const displayedWorkers = workerSearch
    ? availableWorkers.filter(
        (worker) =>
          worker.name.toLowerCase().includes(workerSearch.toLowerCase()) ||
          worker.role.toLowerCase().includes(workerSearch.toLowerCase())
      )
    : availableWorkers;

  // ---------------- Group Workers by Category -----------------
  const categories = ["Skilled", "Nonskilled"];
  const workersByCategory = categories.map((cat) => ({
    category: cat,
    list: displayedWorkers.filter(
      (w) => w.role.toLowerCase() === cat.toLowerCase()
    ),
  }));

  // ---------------- Handlers -----------------
  const sendRequestToWorker = async (worker) => {
  if (!token) {
    alert("You are not logged in or your session expired.");
    return;
  }

  try {
    const body = { jobId: selectedJobId || null, type: "employer-to-worker" };
    const res = await api.post(`/requests/${worker._id}`, body);
    console.log("Request sent successfully:", res.data);

    // Remove worker from available list
    setAvailableWorkers(prev => prev.filter(w => w._id !== worker._id));

    alert("Request sent successfully!");

  } catch (error) {
    console.error("Error sending request:", error.response?.data || error.message);
    alert(error.response?.data?.message || "Failed to send request.");
  }
};
  const openChatWithWorker = (worker) => {
    navigate("/chat", { state: { worker } });
  };

   const toggleProfileEdit = async () => {
  if (editingProfile) {
    // Save profile if currently editing
    try {
      const res = await api.put(`/employer/profile/${userEmail}`, profile);
      setProfile(res.data); // update state with response from server
    } catch (err) {
      console.error("Error updating profile:", err);
      return; // prevent toggling if update fails
    }
  }

  setEditingProfile(!editingProfile);
};

  const handleJobFormChange = (e) => {
    setJobForm({ ...jobForm, [e.target.name]: e.target.value });
  };

  const addJob = async () => {
    if (!jobForm.title || !jobForm.location) {
      alert("Title and location required");
      return;
    }

    try {
      const res = await api.post("/jobs", jobForm);
      setJobs(prev => [...prev, res.data]);
      setJobForm({ title: "", description: "", category: "skilled", location: "", salary: "" });
    } catch (err) {
      console.error("Failed to create job:", err.response?.data || err);
      alert("Could not post job.");
    }
  };

  const updateJob = () => {
    const updatedJobs = [...jobs];
    updatedJobs[editingJobIndex] = jobForm;
    setJobs(updatedJobs);
    setEditingJobIndex(null);
    setJobForm({ title: "", description: "", category: "skilled", location: "", salary: "" });
  };

  const deleteJob = (index) => {
    const updatedJobs = jobs.filter((_, idx) => idx !== index);
    setJobs(updatedJobs);
  };

  const editJob = (index) => {
    setEditingJobIndex(index);
    setJobForm(jobs[index]);
  };

  const acceptWorkerRequest = async (req) => {
    try {
      await api.put(`/requests/${req._id}/accept`);
      setWorkerRequests(prev => prev.filter(r => r._id !== req._id));
      alert(`Accepted request from ${req.sender?.name || req.sender?.email}`);
    } catch (err) {
      console.error(err);
    }
  };

  const rejectWorkerRequest = async (req) => {
    try {
      await api.put(`/requests/${req._id}/reject`);
      setWorkerRequests(prev => prev.filter(r => r._id !== req._id));
      alert(`Rejected request from ${req.sender?.name || req.sender?.email}`);
    } catch (err) {
      console.error(err);
    }
  };

 


  // ---------------- Render -----------------
  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-8">

      {/* ---------------- Profile ---------------- */}
<div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-200 to-zinc-300 py-10 flex justify-center">
  <div className="w-full max-w-4xl bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/40">
    {/* Cover */}
    <div className="relative h-48 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600">
      {profile.cover && (
        <img
          src={profile.cover}
          className="w-full h-full object-cover opacity-80"
        />
      )}
    </div>

    {/* Avatar */}
    <div className="relative flex flex-col items-center -mt-16 px-6">
      <div className="relative">
        <div className="w-36 h-36 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gray-200">
          {profile.avatar ? (
            <img
              src={profile.avatar}
              className="w-full h-full object-cover"
            />
          ) : (
            <FaUserCircle className="text-gray-400 text-8xl w-full h-full" />
          )}
        </div>

        {/* Camera icon for changing avatar */}
        <label className="absolute bottom-2 right-2 bg-black text-white p-2 rounded-full cursor-pointer hover:scale-110 transition">
          <input
            type="file"
            className="hidden"
            onChange={e => {
              const file = e.target.files[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () =>
                setProfile({ ...profile, avatar: reader.result });
              reader.readAsDataURL(file);
            }}
          />
          📷
        </label>
      </div>

      {/* Company Name and Email always visible */}
          <h1 className="mt-4 text-3xl font-bold text-gray-800 text-center">
      {profile.name || user?.name}
    </h1>
    <p className="text-gray-600 text-center">{profile.email || user?.email}</p>

      <div className="flex flex-col items-center mt-6 space-y-4">
  {editingProfile ? (
    <>
      <input
        type="text"
        placeholder="Industry"
        value={profile.industry || ""}
        onChange={(e) => setProfile({ ...profile, industry: e.target.value })}
        className="w-64 md:w-80 rounded-lg px-3 py-2 border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
      />
      <input
        type="text"
        placeholder="Location"
        value={profile.location || ""}
        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
        className="w-64 md:w-80 rounded-lg px-3 py-2 border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none"
      />
    </>
  ) : (
    <p className="text-gray-600 text-center">
      {profile.industry || "Industry"} • {profile.location || "Location"}
    </p>
  )}
</div>

      {/* About */}
      <div className="w-full mt-8">
        <h3 className="font-semibold text-lg mb-3 text-gray-700">
          About Company
        </h3>
        <textarea
          placeholder="Tell people about your company..."
          value={profile.desc || ""}
          readOnly={!editingProfile}
          onChange={e => setProfile({ ...profile, desc: e.target.value })}
          className="w-full rounded-2xl p-4 bg-white/80 border border-gray-300 focus:ring-2 focus:ring-emerald-400 focus:outline-none transition"
        />
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mt-6">
        <input
          placeholder="Website"
          value={profile.website || ""}
          readOnly={!editingProfile}
          onChange={e => setProfile({ ...profile, website: e.target.value })}
          className="rounded-xl px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-emerald-400"
        />
        <input
          placeholder="Founded Year"
          value={profile.founded || ""}
          readOnly={!editingProfile}
          onChange={e => setProfile({ ...profile, founded: e.target.value })}
          className="rounded-xl px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-emerald-400"
        />
        <input
          placeholder="Company Size"
          value={profile.size || ""}
          readOnly={!editingProfile}
          onChange={e => setProfile({ ...profile, size: e.target.value })}
          className="rounded-xl px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-emerald-400"
        />
        <input
          placeholder="Phone"
          value={profile.phone || ""}
          readOnly={!editingProfile}
          onChange={e => setProfile({ ...profile, phone: e.target.value })}
          className="rounded-xl px-4 py-3 bg-white border border-gray-300 focus:ring-2 focus:ring-emerald-400"
        />
      </div>

      <button
        className="mt-8 mb-10 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-10 py-3 rounded-full font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition duration-300"
        onClick={toggleProfileEdit}
      >
        {editingProfile ? "Save Profile" : "Edit Profile"}
      </button>
    </div>
  </div>
</div>
      {/* ---------------- Jobs ---------------- */}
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

        {/* Your Jobs */}
        <div className="mt-6">
          <h3 className="font-semibold mb-2">Your Jobs</h3>
          {jobs.length === 0 && <p className="text-gray-500">No jobs posted yet.</p>}
          {jobs.map((job, idx) => (
            <div key={job._id} className="border p-3 rounded flex justify-between items-center mb-2">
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
          ))}
        </div>
      </div>



{/* -------- Worker Requests -------- */}
<div className="bg-white rounded-2xl shadow-md p-6">
  <h2 className="text-xl font-semibold mb-4">Worker Requests</h2>
  {workerRequests.length === 0 && <p className="text-gray-500">No worker requests.</p>}
  
  {workerRequests.map(req => {
    const worker = req.sender || {};
    return (
      <div
        key={req._id}
        className="border rounded-lg p-4 shadow-md flex flex-col justify-between mb-3"
      >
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

        <p className="text-sm text-gray-600 mb-3">
          Phone: {worker.phone || "N/A"} <br />
          Skills: {worker.skills?.join(", ") || "N/A"} <br />
          Availability: {worker.availability || "N/A"}
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            className="bg-green-600 text-white px-3 py-1 rounded"
            onClick={() => acceptWorkerRequest(req)}
          >
            Accept
          </button>
          <button
            className="bg-red-600 text-white px-3 py-1 rounded"
            onClick={() => rejectWorkerRequest(req)}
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
    );
  })}
</div>
       {workersByCategory.map(({ category, list }) => (
  <div key={category} className="mb-6">
    <h3 className="font-semibold mb-2">{category} Workers</h3>
    {list.length === 0 ? (
      <p className="text-gray-500">No workers available.</p>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto">
        {list.map((worker) => (
          <div key={worker.email} className="border rounded-lg p-4 shadow bg-gray-50">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                {worker.avatar ? (
                  <img src={worker.avatar} className="w-full h-full object-cover" />
                ) : (
                  <FaUserCircle className="w-full h-full text-gray-400" />
                )}
              </div>
              <h4 className="font-semibold">{worker.name}</h4>
            </div>
            <p className="text-sm text-gray-500 mb-2">
              {worker.role} • {worker.email}
            </p>
          <div className="flex gap-2">
  <button
    className="bg-blue-600 text-white px-3 py-1 rounded"
    onClick={() => sendRequestToWorker(worker)}
  >
    Send Request
  </button>

  <button
    className="bg-blue-400 text-white px-3 py-1 rounded"
    onClick={() => openChatWithWorker(worker)}
  >
    Chat
  </button>

  {/* VIEW button to preview worker profile */}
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
))}
    



      {/* ---------------- Preview Worker Modal ---------------- */}
      {previewWorker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full relative overflow-hidden">
            <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-700" onClick={() => setPreviewWorker(null)}>X</button>
            <div className="bg-blue-100 p-6 flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-md relative">
                {previewWorker.avatar ? <img src={previewWorker.avatar} alt={previewWorker.name} className="w-full h-full object-cover" /> : <FaUserCircle className="absolute inset-0 w-full h-full text-gray-400" />}
              </div>
              <h2 className="text-2xl font-bold mt-4">{previewWorker.name}</h2>
              <p className="text-gray-600">{previewWorker.role}</p>
              <p className="text-gray-500 text-sm">{previewWorker.availability || "Available"}</p>
            </div>
            <div className="p-6 space-y-3">
              <p><strong>Email:</strong> {previewWorker.email}</p>
              <p><strong>Phone:</strong> {previewWorker.phone || "N/A"}</p>
              {previewWorker.skills && <p><strong>Skills:</strong> {previewWorker.skills.join(", ")}</p>}
              {previewWorker.location && <p><strong>Location:</strong> {previewWorker.location}</p>}
              {previewWorker.industry && <p><strong>Industry:</strong> {previewWorker.industry}</p>}
              <div className="flex gap-3 mt-4 justify-center">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700" onClick={() => sendRequestToWorker(previewWorker)}>Send Request</button>
                <button className="bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700" onClick={() => { openChatWithWorker(previewWorker); setPreviewWorker(null); }}>Chat</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}