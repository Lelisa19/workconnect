import React, { useEffect, useState } from "react";

const load = (k, d = []) =>
  JSON.parse(localStorage.getItem(k) || JSON.stringify(d));
const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [profile, setProfile] = useState(null);

  // ---------------- LOAD DATA ----------------
  useEffect(() => {
    setUsers(load("workconnect_users"));
    setJobs(load("workconnect_jobs"));
  }, []);

  // ---------------- LOAD PROFILE ----------------
  const viewProfile = (user) => {
    let key = null;

    if (user.role === "skilled")
      key = `wc_skilled_profile_${user.email}`;
    if (user.role === "nonskilled")
      key = `wc_nonskilled_profile_${user.email}`;
    if (user.role === "employer")
      key = `wc_employer_profile_${user.email}`;

    const p = load(key, null);
    setSelectedUser(user);
    setProfile(p);
  };

  // ---------------- SUSPEND / ACTIVATE ----------------
  const toggleUserStatus = (email) => {
    const updated = users.map((u) =>
      u.email === email ? { ...u, active: !u.active } : u
    );
    setUsers(updated);
    save("workconnect_users", updated);
  };

  // ---------------- DELETE USER ----------------
  const deleteUser = (email) => {
    if (!window.confirm("Delete this user permanently?")) return;

    const updated = users.filter((u) => u.email !== email);
    setUsers(updated);
    save("workconnect_users", updated);

    localStorage.removeItem(`wc_skilled_profile_${email}`);
    localStorage.removeItem(`wc_nonskilled_profile_${email}`);
    localStorage.removeItem(`wc_employer_profile_${email}`);
  };

  // ---------------- STATS ----------------
  const stats = {
    totalUsers: users.length,
    skilled: users.filter((u) => u.role === "skilled").length,
    nonskilled: users.filter((u) => u.role === "nonskilled").length,
    employers: users.filter((u) => u.role === "employer").length,
    jobs: jobs.length,
  };

  return (
    <div className="p-6 space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {/* ---------------- STATS ---------------- */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {Object.entries(stats).map(([k, v]) => (
          <div key={k} className="bg-white p-4 rounded shadow text-center">
            <p className="text-sm text-gray-500">{k}</p>
            <p className="text-2xl font-bold">{v}</p>
          </div>
        ))}
      </div>

      {/* ---------------- USERS ---------------- */}
      <section className="bg-white rounded shadow p-4">
        <h2 className="text-xl font-semibold mb-3">All Users</h2>

        {users.length === 0 ? (
          <p className="text-gray-500">No users registered.</p>
        ) : (
          <div className="space-y-2">
            {users.map((u) => (
              <div
                key={u.email}
                className="flex flex-wrap gap-2 justify-between items-center border p-3 rounded"
              >
                <span>
                  {u.email} <b>({u.role})</b>{" "}
                  {!u.active && (
                    <span className="text-red-600 text-xs">Suspended</span>
                  )}
                </span>

                <div className="flex gap-2">
                  <button
                    onClick={() => viewProfile(u)}
                    className="px-3 py-1 bg-gray-200 rounded"
                  >
                    View Profile
                  </button>
                  <button
                    onClick={() => toggleUserStatus(u.email)}
                    className="px-3 py-1 bg-yellow-500 text-white rounded"
                  >
                    {u.active ? "Suspend" : "Activate"}
                  </button>
                  <button
                    onClick={() => deleteUser(u.email)}
                    className="px-3 py-1 bg-red-600 text-white rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ---------------- JOBS ---------------- */}
      <section className="bg-white rounded shadow p-4">
        <h2 className="text-xl font-semibold mb-3">All Jobs</h2>

        {jobs.length === 0 ? (
          <p className="text-gray-500">No jobs posted.</p>
        ) : (
          <div className="space-y-2">
            {jobs.map((j, i) => (
              <div key={i} className="border p-3 rounded">
                <b>{j.title}</b> — {j.category}
                <div className="text-sm text-gray-500">
                  Employer: {j.employerEmail}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ---------------- PROFILE MODAL ---------------- */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <h3 className="text-xl font-bold mb-2">
              {selectedUser.email} ({selectedUser.role})
            </h3>

            {profile ? (
              <pre className="text-sm bg-gray-100 p-3 rounded overflow-auto">
                {JSON.stringify(profile, null, 2)}
              </pre>
            ) : (
              <p className="text-gray-500">No profile found.</p>
            )}

            <button
              onClick={() => {
                setSelectedUser(null);
                setProfile(null);
              }}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
