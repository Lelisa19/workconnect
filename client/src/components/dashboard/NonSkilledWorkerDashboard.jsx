import React, { useEffect, useState, useContext } from "react";
import { FaUserCircle } from "react-icons/fa";
import { AuthContext } from "../../context/AuthContext"; // not "../context/AuthContext"

// Helper functions
const load = (k, d) => JSON.parse(localStorage.getItem(k) || JSON.stringify(d));
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

export default function NonSkilledWorkerDashboard() {
  const { user } = useContext(AuthContext);
  const userEmail = user?.email;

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
  const [jobs, setJobs] = useState([]);
  const [accepted, setAccepted] = useState(() => load(`wc_nonskilled_jobs_${userEmail}`, []));

  // ---------- Companies ----------
  const [companies, setCompanies] = useState([]);
  const [previewCompany, setPreviewCompany] = useState(null);

  // ---------- Load jobs & companies ----------
  useEffect(() => {
    const allJobs = load("workconnect_jobs", []);
    setJobs(allJobs.filter(j => j.category === "nonskilled"));

    const users = load("workconnect_users", []);
    const employers = users.filter(u => u.role === "employer");
    const storedRequests = load(`wc_requests_${userEmail}`, []);
    setCompanies(employers.filter(emp => !storedRequests.includes(emp.email)));
  }, [userEmail]);

  // ---------- Save profile & accepted jobs ----------
  useEffect(() => save(`wc_nonskilled_profile_${userEmail}`, profile), [profile, userEmail]);
  useEffect(() => save(`wc_nonskilled_jobs_${userEmail}`, accepted), [accepted, userEmail]);

  // ---------- Handlers ----------
  const acceptJob = (job) => {
    if (accepted.find(j => j.id === job.id)) return;
    setAccepted([...accepted, { ...job, status: "Accepted" }]);
  };

  const sendRequest = (company) => {
    const key = `wc_requests_${userEmail}`;
    const existing = load(key, []);
    if (!existing.includes(company.email)) {
      existing.push(company.email);
      save(key, existing);
      setCompanies(companies.filter(c => c.email !== company.email));
      alert(`Employment request sent to ${company.name}!`);
    } else {
      alert("Request already sent.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 space-y-8">

      {/* PROFILE */}
      <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center space-y-4 text-center">
        <div className="w-28 h-28 rounded-full bg-gray-200 shadow flex items-center justify-center overflow-hidden">
          {profile.avatar ? <img src={profile.avatar} className="w-full h-full object-cover" /> : <FaUserCircle className="text-gray-400 text-6xl" />}
        </div>
        <label className="text-xs text-blue-600 cursor-pointer">
          Upload photo
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={e => {
              const f = e.target.files[0];
              if (!f) return;
              const r = new FileReader();
              r.onload = () => setProfile({ ...profile, avatar: r.result });
              r.readAsDataURL(f);
            }}
          />
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-sm">
          <input placeholder="Full Name" value={profile.name} disabled={!editing} onChange={e => setProfile({ ...profile, name: e.target.value })} className="border rounded-lg px-3 py-2" />
          <input placeholder="Email" value={profile.email} readOnly className="border rounded-lg px-3 py-2 bg-gray-100 cursor-not-allowed" />
          <input placeholder="Phone" value={profile.phone} disabled={!editing} onChange={e => setProfile({ ...profile, phone: e.target.value })} className="border rounded-lg px-3 py-2" />
          <select value={profile.availability} disabled={!editing} onChange={e => setProfile({ ...profile, availability: e.target.value })} className="border rounded-lg px-3 py-2">
            {["Available", "Busy", "Away"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
          <select value={profile.radius} disabled={!editing} onChange={e => setProfile({ ...profile, radius: e.target.value })} className="border rounded-lg px-3 py-2">
            {["Local", "Regional", "National"].map(opt => <option key={opt} value={opt}>{opt}</option>)}
          </select>
        </div>

        <button className="mt-3 bg-blue-600 text-white px-6 py-2 rounded-full" onClick={() => setEditing(!editing)}>
          {editing ? "Save Profile" : "Edit Profile"}
        </button>
      </div>

      {/* COMPANIES */}
      <div className="bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-3">Available Companies</h2>
        <div className="max-h-96 overflow-y-auto space-y-2">
          {companies.length === 0 ? <p className="text-gray-500">No companies available.</p> :
            companies.map(c => (
              <div key={c.email} className="border p-3 rounded flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{c.name}</h3>
                  <p className="text-sm text-gray-500">{c.industry} • {c.location}</p>
                </div>
                <div className="flex gap-2">
                  <button className="bg-gray-300 text-gray-800 px-3 py-1 rounded" onClick={() => setPreviewCompany(c)}>View</button>
                  <button className="bg-blue-600 text-white px-3 py-1 rounded" onClick={() => sendRequest(c)}>Send Request</button>
                </div>
              </div>
            ))
          }
        </div>
      </div>

      {/* JOBS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-3">Nearby Jobs / Shifts</h2>
          {jobs.length === 0 ? <p className="text-gray-500">No jobs available.</p> :
            jobs.map(j => (
              <div key={j.id} className="bg-white rounded-xl shadow-sm p-4 mb-2">
                <h3 className="font-semibold">{j.title}</h3>
                <p className="text-sm text-gray-500">{j.company} • {j.location}</p>
                <button className="mt-2 bg-emerald-600 text-white px-4 py-1 rounded-full text-sm" onClick={() => acceptJob(j)}>Accept Shift</button>
              </div>
            ))
          }
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-xl font-semibold mb-3">Your Accepted Work</h2>
          {accepted.length === 0 ? <p className="text-sm text-gray-500">No accepted shifts yet.</p> :
            accepted.map((j, i) => (
              <div key={i} className="border rounded-lg p-3 mb-2 flex justify-between">
                <span>{j.title}</span>
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">{j.status}</span>
              </div>
            ))
          }
        </div>
      </div>

      {/* Company Preview */}
      {previewCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full overflow-y-auto max-h-[90vh]">
            <h3 className="text-xl font-bold mb-2">{previewCompany.name}</h3>
            <p><b>Email:</b> {previewCompany.email}</p>
            <p><b>Industry:</b> {previewCompany.industry}</p>
            <p><b>Location:</b> {previewCompany.location}</p>
            <p><b>Description:</b> {previewCompany.desc}</p>
            <div className="flex justify-end gap-3 mt-4 flex-wrap">
              <button className="bg-blue-600 text-white px-4 py-1 rounded" onClick={() => sendRequest(previewCompany)}>Send Request</button>
              <button className="bg-gray-300 text-gray-800 px-4 py-1 rounded" onClick={() => setPreviewCompany(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
