import React, { useState, useEffect, useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import api from "../../services/api";

export default function NonSkilledWorkerDashboard() {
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
    availability: "Available",
    radius: "Local",
    phone: "",
    skills: [],
    experience: "",
  });
  const [editing, setEditing] = useState(false);

  // ---------- Jobs ----------
  const [availableJobs, setAvailableJobs] = useState([]);
  const [acceptedJobs, setAcceptedJobs] = useState([]);

  // ---------- Employers ----------
  const [availableEmployers, setAvailableEmployers] = useState([]);
  const [employerRequests, setEmployerRequests] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);

  // ---------- Fetch Dashboard Data ----------
  useEffect(() => {
    async function fetchData() {
      try {
        const jobsRes = await api.get("/jobs");
        setAvailableJobs(Array.isArray(jobsRes.data) ? jobsRes.data : []);

       
        // fetch requests where current user is receiver (worker)
        const employerReqRes = await api.get(`/worker-requests`);
        // only show those sent by employers
        const employerReqs = Array.isArray(employerReqRes.data)
          ? employerReqRes.data.filter(r => r.type === "employer-to-worker")
          : [];
        setEmployerRequests(employerReqs);

        // requests sent by this worker (could filter local state)
        const sentReqRes = await api.get(`/worker-requests`);
        const sentReqs = Array.isArray(sentReqRes.data)
          ? sentReqRes.data.filter(r => r.sender.email === userEmail && r.type === "worker-to-employer")
              .map(r => ({ email: r.receiver?.email || "" }))
          : [];
        setSentRequests(sentReqs);

        const acceptedRes = await api.get(`/jobs/accepted?workerEmail=${userEmail}`);
        setAcceptedJobs(Array.isArray(acceptedRes.data) ? acceptedRes.data : []);
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      }
    }
    fetchData();
  }, [userEmail]);
useEffect(() => {
  async function fetchEmployers() {
    try {
      const res = await api.get("/users?role=employer");
      const employers = Array.isArray(res.data) ? res.data.filter(u => u.email !== userEmail) : [];
      setAvailableEmployers(employers);
      console.log("Employers fetched:", employers); // for debugging
    } catch (err) {
      console.error("Failed to fetch employers:", err);
    }
  }
  fetchEmployers();
}, [userEmail]);
  // ---------- Handlers ----------
  const toggleProfileEdit = () => setEditing(!editing);

  const sendRequestForJob = async (job) => {
    try {
      await api.post(`/jobs/${job.id}/requests`, {
        workerEmail: userEmail,
        workerName: profile.name,
        phone: profile.phone,
        availability: profile.availability,
      });
      setSentRequests(prev => [...prev, { jobId: job.id }]);
      alert(`Request sent to ${job.company}`);
    } catch (err) {
      console.error(err);
      alert("Failed to send request.");
    }
  };

  const sendRequestToEmployer = async (employer) => {
    // avoid sending twice
    if (sentRequests.find(r => r.email === employer.email)) {
      alert("You have already sent a request to this employer.");
      return;
    }

    try {
      const body = { jobId: null, type: "worker-to-employer" };
      const res = await api.post(`/worker-requests/${employer._id}`, body);
      setSentRequests(prev => [...prev, { email: employer.email }]);
      alert(`Request sent to ${employer.name}`);
    } catch (err) {
      console.error("Error sending request:", err.response?.data || err.message || err);
      alert(err.response?.data?.message || "Failed to send request.");
    }
  };

  const acceptEmployerRequest = async (req) => {
    try {
      await api.put(`/worker-requests/${req._id}/accept`);
      setEmployerRequests(prev => prev.filter(r => r._id !== req._id));
      alert(`Accepted request from ${req.sender?.email || "employer"}`);
    } catch (err) {
      console.error(err);
    }
  };

  const rejectEmployerRequest = async (req) => {
    try {
      await api.put(`/worker-requests/${req._id}/reject`);
      setEmployerRequests(prev => prev.filter(r => r._id !== req._id));
    } catch (err) {
      console.error(err);
    }
  };

  const openChatWithEmployer = (employer) => {
    localStorage.setItem("chat_with", JSON.stringify(employer));
    navigate("/chat");
  };

  const viewProfile = (employer) => setPreviewEmployer(employer);

  // ---------- Render ----------
  return (
    <div className="min-h-screen p-6 bg-gray-50 space-y-8">

      {/* ---------- Profile ---------- */}
     <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-200 to-zinc-300 py-10 flex justify-center">
  <div className="w-full max-w-4xl bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border border-white/40">
    
    {/* Header Gradient */}
    <div className="relative h-48 bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-600 rounded-t-3xl"></div>
    
    {/* Avatar & Profile Info */}
    <div className="relative flex flex-col items-center -mt-20 px-6">
      
      {/* Avatar */}
      <div className="relative w-36 h-36 rounded-full border-4 border-white shadow-xl overflow-hidden bg-gray-200">
        {profile.avatar 
          ? <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" /> 
          : <FaUserCircle className="text-gray-400 text-8xl w-full h-full" />}
        
        <label className={`absolute bottom-2 right-2 bg-black/70 text-white p-2 rounded-full cursor-pointer hover:scale-110 transition transform ${editing ? "block" : "hidden"}`} title="Change profile picture">
          <input 
            type="file" 
            className="hidden" 
            accept="image/*" 
            onChange={e => {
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
      <h1 className="mt-4 text-3xl font-bold text-gray-800 text-center">{profile.name || user?.name || "Full Name"}</h1>
      <p className="text-gray-600 text-center mt-1">{profile.email || user?.email || "Email Address"}</p>

      {/* Editable Info Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-xl">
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

      </div>

      {/* About Me */}
      <div className="w-full mt-6">
        <h3 className="font-semibold text-lg mb-3 text-gray-700">About Me</h3>
        <textarea
          placeholder="Write about your experience..."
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
      {/* ---------- All Cards ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Employer Requests */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Requests from Employers</h2>
          <div className="max-h-96 overflow-y-auto">
            {employerRequests.length === 0 ? (
              <p>No requests from employers.</p>
            ) : (
              employerRequests.map(req => {
                const emp = req.sender || {};
                return (
                  <div key={req._id} className="border rounded-lg p-4 mb-3 shadow flex flex-col md:flex-row justify-between items-center gap-2 bg-gray-50">
                    <div onClick={() => viewProfile(emp)} className="flex items-center gap-3 cursor-pointer">
                      <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                        {emp.avatar ? <img src={emp.avatar} className="w-full h-full object-cover" /> : <FaUserCircle className="w-full h-full text-gray-400" />}
                      </div>
                      <div>
                        <h3 className="font-semibold">{emp.name}</h3>
                        <p className="text-sm text-gray-500">{emp.industry} • {emp.location}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => acceptEmployerRequest(req)}>Accept</button>
                      <button className="bg-red-600 text-white px-3 py-1 rounded" onClick={() => rejectEmployerRequest(req)}>Reject</button>
                      <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer(emp)}>Chat</button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Available Jobs */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Available Jobs</h2>
          <div className="max-h-96 overflow-y-auto">
            {availableJobs.length === 0 ? <p>No available jobs.</p> :
              availableJobs.map(job => (
                <div key={job.id} className="border rounded-lg p-4 mb-3 shadow bg-gray-50">
                  <p className="font-semibold">{job.title}</p>
                  <p className="text-sm text-gray-500">{job.company} • {job.location} • {job.salary}</p>
                  <div className="flex gap-2 mt-2">
                    <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => sendRequestForJob(job)}>Send Request</button>
                    <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer({ name: job.company, email: job.companyEmail })}>Chat</button>
                  </div>
                </div>
              ))
            }
          </div>
        </div>

        {/* Accepted Jobs */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Accepted Jobs</h2>
          <div className="max-h-96 overflow-y-auto">
            {acceptedJobs.length === 0 ? <p>No accepted jobs.</p> :
              acceptedJobs.map(job => (
                <div key={job.id} className="border rounded-lg p-4 mb-3 shadow flex justify-between items-center bg-gray-50">
                  <p className="font-semibold">{job.title}</p>
                  <span className="text-green-700 px-2 py-1 bg-green-100 rounded-full">{job.status}</span>
                </div>
              ))
            }
          </div>
        </div>

        {/* Available Employers */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Available Employers</h2>
          <div className="max-h-96 overflow-y-auto">
            {availableEmployers.length === 0 ? <p>No available employers.</p> :
              availableEmployers.map(emp => (
                <div key={emp.email} className="border rounded-lg p-4 mb-3 shadow bg-gray-50 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden mb-2">
                    {emp.avatar ? <img src={emp.avatar} className="w-full h-full object-cover" /> : <FaUserCircle className="w-full h-full text-gray-400" />}
                  </div>
                  <div className="text-center mb-2">
                    <p className="font-semibold">{emp.name}</p>
                    <p className="text-sm text-gray-500">{emp.industry} • {emp.location}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap justify-center">
                    <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => sendRequestToEmployer(emp)}>Send Request</button>
                    <button className="bg-blue-400 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer(emp)}>Chat</button>
                    <button className="bg-gray-600 text-white px-3 py-1 rounded" onClick={() => viewProfile(emp)}>View</button>
                  </div>
                </div>
              ))
            }
          </div>
        </div>
      </div>

      {/* ---------- Preview Employer Modal ---------- */}
      {previewEmployer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-lg max-w-md w-full relative overflow-hidden">
            <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-700" onClick={() => setPreviewEmployer(null)}>✕</button>
            <div className="bg-indigo-100 p-6 flex flex-col items-center">
              <div className="w-32 h-32 rounded-full bg-gray-200 overflow-hidden border-4 border-white shadow-md relative">
                {previewEmployer.avatar ? <img src={previewEmployer.avatar} alt={previewEmployer.name} className="w-full h-full object-cover" /> : <FaUserCircle className="absolute inset-0 w-full h-full text-gray-400" />}
              </div>
              <h2 className="text-2xl font-bold mt-4">{previewEmployer.name}</h2>
              <p className="text-gray-600">{previewEmployer.role || "Employer"}</p>
              <p className="text-gray-500 text-sm">{previewEmployer.location || "Location N/A"}</p>
            </div>
            <div className="p-6 space-y-2">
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