import React, { useState, useEffect, useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import axios from "axios";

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
        const jobsRes = await axios.get("/api/jobs");
        setAvailableJobs(Array.isArray(jobsRes.data) ? jobsRes.data : []);

        const usersRes = await axios.get("/api/users?role=employer");
        const allUsers = Array.isArray(usersRes.data) ? usersRes.data : [];
        setAvailableEmployers(allUsers.filter(u => u.email !== userEmail));

        const employerReqRes = await axios.get(`/api/requests?toEmail=${userEmail}&toRole=worker`);
        setEmployerRequests(Array.isArray(employerReqRes.data) ? employerReqRes.data : []);

        const sentReqRes = await axios.get(`/api/requests?fromEmail=${userEmail}&fromRole=worker`);
        setSentRequests(Array.isArray(sentReqRes.data) ? sentReqRes.data : []);

        const acceptedRes = await axios.get(`/api/jobs/accepted?workerEmail=${userEmail}`);
        setAcceptedJobs(Array.isArray(acceptedRes.data) ? acceptedRes.data : []);
      } catch (error) {
        console.error("Failed to load dashboard data:", error);
      }
    }
    fetchData();
  }, [userEmail]);

  // ---------- Handlers ----------
  const toggleProfileEdit = () => setEditing(!editing);

  const sendRequestForJob = async (job) => {
    try {
      await axios.post(`/api/jobs/${job.id}/requests`, {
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
    try {
      await axios.post("/api/requests", {
        fromEmail: userEmail,
        fromRole: "worker",
        toEmail: employer.email,
        toRole: "employer",
        status: "pending",
      });
      setSentRequests(prev => [...prev, { email: employer.email }]);
      alert(`Request sent to ${employer.name}`);
    } catch (err) {
      console.error(err);
      alert("Failed to send request.");
    }
  };

  const acceptEmployerRequest = async (req) => {
    try {
      await axios.patch(`/api/requests/${req.id}`, { status: "accepted" });
      setEmployerRequests(prev => prev.filter(r => r.id !== req.id));
      alert(`Accepted request from ${req.fromEmail}`);
    } catch (err) {
      console.error(err);
    }
  };

  const rejectEmployerRequest = async (req) => {
    try {
      await axios.patch(`/api/requests/${req.id}`, { status: "rejected" });
      setEmployerRequests(prev => prev.filter(r => r.id !== req.id));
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
      <div className="relative bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-3xl shadow-xl text-center py-10 px-6">
        {/* Avatar */}
        <div className="relative w-36 h-36 mx-auto rounded-full bg-gray-200 shadow-lg ring-4 ring-white overflow-hidden">
          {profile.avatar ? <img src={profile.avatar} className="w-full h-full object-cover" /> : <FaUserCircle className="text-white text-8xl" />}
          <label className="absolute bottom-2 right-2 bg-white text-indigo-600 rounded-full p-2 cursor-pointer hover:scale-110 transition">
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
            📷
          </label>
        </div>

        <h1 className="mt-4 text-3xl font-bold text-white">{profile.name || user?.name}</h1>
        <p className="text-indigo-200">{profile.email || user?.email}</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 max-w-xl mx-auto">
          <input
            placeholder="Phone"
            value={profile.phone}
            readOnly={!editing}
            onChange={e => setProfile({ ...profile, phone: e.target.value })}
            className="rounded-xl px-4 py-2 bg-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-300"
          />
          <select
            value={profile.availability}
            disabled={!editing}
            onChange={e => setProfile({ ...profile, availability: e.target.value })}
            className="rounded-xl px-4 py-2 bg-white focus:ring-2 focus:ring-indigo-300"
          >
            {["Available","Busy","Away"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
          <select
            value={profile.radius}
            disabled={!editing}
            onChange={e => setProfile({ ...profile, radius: e.target.value })}
            className="rounded-xl px-4 py-2 bg-white focus:ring-2 focus:ring-indigo-300"
          >
            {["Local","Regional","National"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
          <input
            placeholder="Experience"
            value={profile.experience}
            readOnly={!editing}
            onChange={e => setProfile({ ...profile, experience: e.target.value })}
            className="rounded-xl px-4 py-2 bg-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-300"
          />
        </div>

        <button
          className="mt-6 bg-white text-indigo-600 font-semibold px-10 py-3 rounded-full shadow-lg hover:scale-105 transition"
          onClick={toggleProfileEdit}
        >
          {editing ? "Save Profile" : "Edit Profile"}
        </button>
      </div>

      {/* ---------- Employer Requests ---------- */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Requests from Employers</h2>
        {employerRequests.length === 0 ? <p>No requests from employers.</p> :
          employerRequests.map(emp => (
            <div key={emp.id} className="border rounded-lg p-4 mb-3 shadow flex flex-col md:flex-row justify-between items-center gap-2 bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                  {emp.avatar ? <img src={emp.avatar} className="w-full h-full object-cover" /> : <FaUserCircle className="w-full h-full text-gray-400" />}
                </div>
                <div>
                  <h3 className="font-semibold">{emp.name}</h3>
                  <p className="text-sm text-gray-500">{emp.industry} • {emp.location}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={() => acceptEmployerRequest(emp)}>Accept</button>
                <button className="bg-red-600 text-white px-3 py-1 rounded" onClick={() => rejectEmployerRequest(emp)}>Reject</button>
                <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer(emp)}>Chat</button>
              </div>
            </div>
          ))
        }
      </div>

      {/* ---------- Jobs & Employers ---------- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Available Jobs */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Available Jobs</h2>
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

        {/* Accepted Jobs */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Accepted Jobs</h2>
          {acceptedJobs.length === 0 ? <p>No accepted jobs.</p> :
            acceptedJobs.map(job => (
              <div key={job.id} className="border rounded-lg p-4 mb-3 shadow flex justify-between items-center bg-gray-50">
                <p className="font-semibold">{job.title}</p>
                <span className="text-green-700 px-2 py-1 bg-green-100 rounded-full">{job.status}</span>
              </div>
            ))
          }
        </div>

        {/* Available Employers */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Available Employers</h2>
          {availableEmployers.length === 0 ? <p>No available employers.</p> :
            availableEmployers.map(emp => (
              <div key={emp.email} className="border rounded-lg p-4 mb-3 shadow flex flex-col md:flex-row justify-between items-center gap-2 bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                    {emp.avatar ? <img src={emp.avatar} className="w-full h-full object-cover" /> : <FaUserCircle className="w-full h-full text-gray-400" />}
                  </div>
                  <div>
                    <h3 className="font-semibold">{emp.name}</h3>
                    <p className="text-sm text-gray-500">{emp.industry} • {emp.location}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => sendRequestToEmployer(emp)}>Send Request</button>
                  <button className="bg-blue-400 text-white px-3 py-1 rounded" onClick={() => openChatWithEmployer(emp)}>Chat</button>
                  <button className="bg-gray-600 text-white px-3 py-1 rounded" onClick={() => viewProfile(emp)}>View</button>
                </div>
              </div>
            ))
          }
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