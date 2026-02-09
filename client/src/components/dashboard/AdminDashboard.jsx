import React, { useEffect, useState } from "react";
import { FaUserCircle, FaSearch, FaPlus, FaPaperPlane } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const load = (k, d = []) => JSON.parse(localStorage.getItem(k) || JSON.stringify(d));
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [profile, setProfile] = useState(null);

  const [userSearch, setUserSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const [jobSearch, setJobSearch] = useState("");
  const [newJob, setNewJob] = useState({ title: "", category: "skilled", employerEmail: "", location: "", salary: "" });
  const [editingJob, setEditingJob] = useState(null);

  // ---------------- LOAD DATA ----------------
  useEffect(() => {
    setUsers(load("workconnect_users"));
    setJobs(load("workconnect_jobs"));
  }, []);

  // ---------------- FILTERED DATA ----------------
  const filteredUsers = users.filter((u) => {
    const matchesSearch = u.email.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole = roleFilter === "all" || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const filteredJobs = jobs.filter((j) =>
    j.title.toLowerCase().includes(jobSearch.toLowerCase()) ||
    j.employerEmail.toLowerCase().includes(jobSearch.toLowerCase())
  );

  // ---------------- PROFILE ----------------
  const viewProfile = (user) => {
    let key = null;
    if (user.role === "skilled") key = `wc_skilled_profile_${user.email}`;
    if (user.role === "nonskilled") key = `wc_nonskilled_profile_${user.email}`;
    if (user.role === "employer") key = `wc_employer_profile_${user.email}`;
    const p = load(key, null);
    setSelectedUser(user);
    setProfile(p);
  };

  // ---------------- USER MANAGEMENT ----------------
  const toggleUserStatus = (email) => {
    const updated = users.map((u) => (u.email === email ? { ...u, active: !u.active } : u));
    setUsers(updated);
    save("workconnect_users", updated);
  };

  const deleteUser = (email) => {
    if (!window.confirm("Delete this user permanently?")) return;
    const updated = users.filter((u) => u.email !== email);
    setUsers(updated);
    save("workconnect_users", updated);
    localStorage.removeItem(`wc_skilled_profile_${email}`);
    localStorage.removeItem(`wc_nonskilled_profile_${email}`);
    localStorage.removeItem(`wc_employer_profile_${email}`);
  };

  const openChat = (user) => {
    localStorage.setItem("chat_with", JSON.stringify(user));
    navigate("/chat");
  };

  // ---------------- JOB MANAGEMENT ----------------
  const saveJob = (job) => {
    if (!job.title || !job.employerEmail) return alert("Title and Employer required");
    if (job.id) {
      // edit
      const updated = jobs.map((j) => (j.id === job.id ? job : j));
      setJobs(updated);
      save("workconnect_jobs", updated);
      setEditingJob(null);
    } else {
      // add new
      const id = Date.now();
      const updated = [...jobs, { ...job, id }];
      setJobs(updated);
      save("workconnect_jobs", updated);
      setNewJob({ title: "", category: "skilled", employerEmail: "", location: "", salary: "" });
    }
  };

  const deleteJob = (id) => {
    if (!window.confirm("Delete this job?")) return;
    const updated = jobs.filter((j) => j.id !== id);
    setJobs(updated);
    save("workconnect_jobs", updated);
  };

  const stats = {
    totalUsers: users.length,
    skilled: users.filter((u) => u.role === "skilled").length,
    nonskilled: users.filter((u) => u.role === "nonskilled").length,
    employers: users.filter((u) => u.role === "employer").length,
    jobs: jobs.length,
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold text-center">Admin Dashboard</h1>

      {/* ---------------- STATS ---------------- */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(stats).map(([k, v]) => (
          <div key={k} className="bg-white p-4 rounded shadow text-center">
            <p className="text-sm text-gray-500 capitalize">{k}</p>
            <p className="text-2xl font-bold">{v}</p>
          </div>
        ))}
      </div>

      {/* ---------------- USERS & JOBS SIDE BY SIDE ---------------- */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* USERS MANAGEMENT */}
        <section className="bg-white rounded-xl shadow p-6 flex-1 overflow-y-auto max-h-[600px]">
          <h2 className="text-2xl font-semibold mb-4">Users Management</h2>
          <div className="flex flex-col md:flex-row gap-2 mb-4">
            <div className="flex items-center border rounded px-2 bg-gray-100">
              <FaSearch className="text-gray-400 mr-2" />
              <input type="text" placeholder="Search by email..." className="bg-gray-100 w-full py-1 outline-none" value={userSearch} onChange={(e) => setUserSearch(e.target.value)} />
            </div>
            <select className="border rounded px-3 py-1" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
              <option value="all">All Roles</option>
              <option value="skilled">Skilled</option>
              <option value="nonskilled">Non-Skilled</option>
              <option value="employer">Employer</option>
            </select>
          </div>

          {filteredUsers.length === 0 ? <p className="text-gray-500">No users found.</p> :
            <div className="space-y-3">
              {filteredUsers.map((u) => (
                <div key={u.email} className="flex flex-col md:flex-row md:justify-between items-center gap-2 md:gap-0 border rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
                      {u.avatar ? <img src={u.avatar} alt={u.name} className="w-full h-full object-cover" /> : <FaUserCircle className="text-gray-400 w-full h-full" />}
                    </div>
                    <div>
                      <p className="font-semibold">{u.name || u.email}</p>
                      <p className="text-sm text-gray-500">{u.email} • <span className="capitalize">{u.role}</span></p>
                      {!u.active && <span className="text-red-600 text-xs">Suspended</span>}
                    </div>
                  </div>

                  <div className="flex gap-2 mt-2 md:mt-0">
                    <button onClick={() => viewProfile(u)} className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition">View Profile</button>
                    <button onClick={() => toggleUserStatus(u.email)} className={`px-3 py-1 rounded text-white ${u.active ? "bg-yellow-500 hover:bg-yellow-600" : "bg-green-600 hover:bg-green-700"}`}>{u.active ? "Suspend" : "Activate"}</button>
                    <button onClick={() => deleteUser(u.email)} className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded transition">Delete</button>
                    <button onClick={() => openChat(u)} className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white rounded flex items-center gap-1"><FaPaperPlane /> Chat</button>
                  </div>
                </div>
              ))}
            </div>
          }
        </section>

        {/* JOBS MANAGEMENT */}
        <section className="bg-white rounded-xl shadow p-6 flex-1 overflow-y-auto max-h-[600px]">
          <h2 className="text-2xl font-semibold mb-4">Jobs Management</h2>

          {/* ADD JOB INLINE */}
          <div className="border p-4 rounded-lg mb-4 bg-gray-50 space-y-2">
            <h3 className="font-bold">Add / Edit Job</h3>
            <input type="text" placeholder="Job Title" className="border px-3 py-2 rounded w-full"
              value={editingJob ? editingJob.title : newJob.title} onChange={(e) => editingJob ? setEditingJob({ ...editingJob, title: e.target.value }) : setNewJob({ ...newJob, title: e.target.value })} />
            <input type="text" placeholder="Employer Email" className="border px-3 py-2 rounded w-full"
              value={editingJob ? editingJob.employerEmail : newJob.employerEmail} onChange={(e) => editingJob ? setEditingJob({ ...editingJob, employerEmail: e.target.value }) : setNewJob({ ...newJob, employerEmail: e.target.value })} />
            <input type="text" placeholder="Location" className="border px-3 py-2 rounded w-full"
              value={editingJob ? editingJob.location : newJob.location} onChange={(e) => editingJob ? setEditingJob({ ...editingJob, location: e.target.value }) : setNewJob({ ...newJob, location: e.target.value })} />
            <input type="text" placeholder="Salary" className="border px-3 py-2 rounded w-full"
              value={editingJob ? editingJob.salary : newJob.salary} onChange={(e) => editingJob ? setEditingJob({ ...editingJob, salary: e.target.value }) : setNewJob({ ...newJob, salary: e.target.value })} />
            <select className="border px-3 py-2 rounded w-full" value={editingJob ? editingJob.category : newJob.category}
              onChange={(e) => editingJob ? setEditingJob({ ...editingJob, category: e.target.value }) : setNewJob({ ...newJob, category: e.target.value })}>
              <option value="skilled">Skilled</option>
              <option value="nonskilled">Non-Skilled</option>
            </select>
            <div className="flex justify-end gap-2">
              {editingJob ? (
                <button onClick={() => setEditingJob(null)} className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500">Cancel</button>
              ) : null}
              <button onClick={() => saveJob(editingJob || newJob)} className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700">{editingJob ? "Save Changes" : "Add Job"}</button>
            </div>
          </div>

          {/* SEARCH JOBS */}
          <div className="flex items-center border rounded px-2 mb-4 bg-gray-100">
            <FaSearch className="text-gray-400 mr-2" />
            <input type="text" placeholder="Search by job title or employer..." className="bg-gray-100 w-full py-1 outline-none" value={jobSearch} onChange={(e) => setJobSearch(e.target.value)} />
          </div>

          {/* JOB LIST */}
          {filteredJobs.length === 0 ? <p className="text-gray-500">No jobs found.</p> :
            <div className="space-y-3">
              {filteredJobs.map((j) => (
                <div key={j.id} className="border p-4 rounded-lg hover:shadow-md transition flex justify-between items-center">
                  <div>
                    <p className="font-bold text-lg">{j.title}</p>
                    <p className="text-sm text-gray-500 capitalize">Category: {j.category}</p>
                    <p className="text-sm text-gray-500">Employer: {j.employerEmail}</p>
                    {j.salary && <p className="text-sm text-gray-500">Salary: {j.salary}</p>}
                    {j.location && <p className="text-sm text-gray-500">Location: {j.location}</p>}
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setEditingJob(j)} className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 text-white rounded transition">Edit</button>
                    <button onClick={() => deleteJob(j.id)} className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded transition">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          }

        </section>
      </div>

      {/* ---------------- PROFILE MODAL ---------------- */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-lg">
            <div className="flex flex-col items-center space-y-3">
              {profile?.avatar ? (
                <img src={profile.avatar} className="w-32 h-32 rounded-full object-cover" />
              ) : (
                <FaUserCircle className="w-32 h-32 text-gray-400" />
              )}
              <h3 className="text-xl font-bold">{selectedUser.name || selectedUser.email}</h3>
              <p className="text-gray-500 capitalize">{selectedUser.role}</p>
              {profile?.location && <p className="text-sm text-gray-500">Location: {profile.location}</p>}
              {profile?.phone && <p className="text-sm text-gray-500">Phone: {profile.phone}</p>}
              {profile?.industry && <p className="text-sm text-gray-500">Industry: {profile.industry}</p>}
              {profile?.companyName && <p className="text-sm text-gray-500">Company: {profile.companyName}</p>}
              {profile?.description && <p className="text-sm text-gray-500">Description: {profile.description}</p>}
              <pre className="text-sm bg-gray-100 p-3 rounded overflow-auto w-full">{JSON.stringify(profile, null, 2)}</pre>
              <button onClick={() => { setSelectedUser(null); setProfile(null); }} className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">Close</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
