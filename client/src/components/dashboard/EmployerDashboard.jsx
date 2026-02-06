import React, { useEffect, useState } from "react";
import { FaUserCircle, FaCheckCircle } from "react-icons/fa";

// =================== WCButton ===================
const WCButton = ({ children, variant = "primary", className = "", ...props }) => {
  const base = "font-medium px-5 py-2 rounded-lg shadow transition duration-200";
  const styles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-green-600 text-white hover:bg-green-700",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export default function EmployerDashboard() {
  // ===== Company Profile =====
  const [companyProfile, setCompanyProfile] = useState({
    name: "",
    email: "",
    desc: "",
    industry: "",
    location: "",
    logo: null,
  });
  const [editingProfile, setEditingProfile] = useState(true);
  const [verified] = useState(true);

  // ===== Jobs =====
  const [jobs, setJobs] = useState([]);
  const [jobTitle, setJobTitle] = useState("");
  const [jobCategory, setJobCategory] = useState("skilled");
  const [jobLocation, setJobLocation] = useState("");
  const [jobSalary, setJobSalary] = useState("");
  const [jobType, setJobType] = useState("full-time");
  const [searchJobs, setSearchJobs] = useState("");

  // ===== Employees =====
  const [employeeRequests, setEmployeeRequests] = useState([]);
  const [availableEmployees, setAvailableEmployees] = useState([]);
  const [companyEmployees, setCompanyEmployees] = useState([]);
  const [previewEmployee, setPreviewEmployee] = useState(null);
  const [filterEmployeeType, setFilterEmployeeType] = useState("all");

  // ===== Load Local Storage =====
  useEffect(() => {
    // Load company profile
    const storedProfile = JSON.parse(localStorage.getItem("employer_profile"));
    if (storedProfile) setCompanyProfile(storedProfile);

    // Load company employees
    const storedEmployees = JSON.parse(localStorage.getItem("company_employees")) || [];
    setCompanyEmployees(storedEmployees);

    // Load jobs
    const storedJobs = JSON.parse(localStorage.getItem("workconnect_jobs")) || [];
    setJobs(storedJobs);

    // Load all registered users as available employees (skilled + nonskilled)
    const allUsers = JSON.parse(localStorage.getItem("workconnect_users")) || [];
    const available = allUsers.filter(
      (u) =>
        !storedEmployees.some((e) => e.email === u.email) &&
        !employeeRequests.some((e) => e.email === u.email) &&
        u.role !== "employer"
    );
    setAvailableEmployees(available);
  }, []);

  // ===== Handlers =====
  const handleProfileSave = () => {
    localStorage.setItem("employer_profile", JSON.stringify(companyProfile));
    setEditingProfile(false);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCompanyProfile({ ...companyProfile, logo: reader.result });
    reader.readAsDataURL(file);
  };

  // ===== Jobs =====
  const handlePostJob = (e) => {
    e.preventDefault();
    const employerEmail = companyProfile.email || JSON.parse(localStorage.getItem("workconnect_user"))?.email;
    if (!employerEmail) return alert("You must be logged in.");

    const newJob = {
      id: Date.now(),
      title: jobTitle,
      category: jobCategory,
      location: jobLocation,
      salary: jobSalary,
      type: jobType,
      employerEmail,
      status: "Open",
    };

    const updatedJobs = [...jobs, newJob];
    setJobs(updatedJobs);
    localStorage.setItem("workconnect_jobs", JSON.stringify(updatedJobs));

    setJobTitle(""); setJobLocation(""); setJobSalary(""); setJobType("full-time"); setJobCategory("skilled");
  };

  const handleDeleteJob = (id) => {
    const updated = jobs.filter(j => j.id !== id);
    setJobs(updated);
    localStorage.setItem("workconnect_jobs", JSON.stringify(updated));
  };

  // ===== Employee Controls =====
  const handleAcceptEmployee = (emp) => {
    const accepted = { ...emp, status: "active", jobTitle: "", salary: "", department: "" };
    const updated = [...companyEmployees, accepted];
    setCompanyEmployees(updated);
    localStorage.setItem("company_employees", JSON.stringify(updated));

    // remove from requests or available list
    setEmployeeRequests(employeeRequests.filter(e => e.email !== emp.email));
    setAvailableEmployees(availableEmployees.filter(e => e.email !== emp.email));
    setPreviewEmployee(null);
  };

  const handleRejectEmployee = (empEmail, from = "request") => {
    if (from === "request") setEmployeeRequests(employeeRequests.filter(e => e.email !== empEmail));
    if (from === "available") setAvailableEmployees(availableEmployees.filter(e => e.email !== empEmail));
    setPreviewEmployee(null);
  };

  const handleSendRequest = (emp) => {
    setEmployeeRequests([...employeeRequests, emp]);
    setAvailableEmployees(availableEmployees.filter(e => e.email !== emp.email));
  };

  const handleUpdateEmployee = (email, updates) => {
    const updated = companyEmployees.map(emp => emp.email === email ? { ...emp, ...updates } : emp);
    setCompanyEmployees(updated);
    localStorage.setItem("company_employees", JSON.stringify(updated));
  };

  const handleDeleteEmployee = (email) => {
    const updated = companyEmployees.filter(emp => emp.email !== email);
    setCompanyEmployees(updated);
    localStorage.setItem("company_employees", JSON.stringify(updated));
  };

  const filteredJobs = jobs.filter(job =>
    job.employerEmail === companyProfile.email &&
    job.title.toLowerCase().includes(searchJobs.toLowerCase())
  );

  const filteredCompanyEmployees =
    filterEmployeeType === "all"
      ? companyEmployees
      : companyEmployees.filter(e => e.role === filterEmployeeType);

  // ===== JSX =====
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 p-6">

      {/* ===== Profile ===== */}
      <section className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-6 mb-8">
        {editingProfile ? (
          <>
            <h2 className="text-2xl font-bold mb-4">Company Profile Setup</h2>
            <div className="flex flex-col items-center mb-4">
              {companyProfile.logo ? <img src={companyProfile.logo} alt="logo" className="w-24 h-24 rounded-full" /> : <FaUserCircle size={90} className="text-gray-400" />}
              <input type="file" onChange={handleLogoUpload} className="mt-2" />
            </div>
            <input className="wc-input mb-2" placeholder="Company Name" value={companyProfile.name} onChange={e => setCompanyProfile({ ...companyProfile, name: e.target.value })} />
            <input className="wc-input mb-2" placeholder="Email" value={companyProfile.email} onChange={e => setCompanyProfile({ ...companyProfile, email: e.target.value })} />
            <input className="wc-input mb-2" placeholder="Industry" value={companyProfile.industry} onChange={e => setCompanyProfile({ ...companyProfile, industry: e.target.value })} />
            <input className="wc-input mb-2" placeholder="Location" value={companyProfile.location} onChange={e => setCompanyProfile({ ...companyProfile, location: e.target.value })} />
            <textarea className="wc-input mb-2" placeholder="Company Description" value={companyProfile.desc} onChange={e => setCompanyProfile({ ...companyProfile, desc: e.target.value })} />
            <WCButton variant="primary" onClick={handleProfileSave}>Save Profile</WCButton>
          </>
        ) : (
          <div className="text-center">
            {companyProfile.logo ? <img src={companyProfile.logo} className="w-24 h-24 mx-auto rounded-full mb-2" /> : <FaUserCircle size={90} className="mx-auto text-gray-400 mb-2" />}
            <h2 className="text-2xl font-bold flex justify-center gap-2">{companyProfile.name} {verified && <FaCheckCircle className="text-blue-600" />}</h2>
            <p className="text-gray-600">{companyProfile.industry} • {companyProfile.location}</p>
            <p className="text-gray-700">{companyProfile.desc}</p>
            <p className="text-gray-600 mt-1">Email: {companyProfile.email}</p>
            <div className="flex justify-center gap-6 mt-4 text-sm">
              <span><b>{filteredJobs.length}</b> Jobs Posted</span>
              <span><b>{companyEmployees.length}</b> Employees</span>
            </div>
            <WCButton variant="secondary" className="mt-4" onClick={() => setEditingProfile(true)}>Edit Profile</WCButton>
          </div>
        )}
      </section>

      {/* ===== Horizontal Flow: Jobs + Employees ===== */}
      <div className="flex flex-col lg:flex-row gap-6">

        {/* ===== Job Section ===== */}
        <section className="flex-1 bg-white rounded-xl shadow p-6">
          <h2 className="wc-section-title mb-3">Jobs</h2>
          <form className="flex flex-col gap-3 mb-4" onSubmit={handlePostJob}>
            <input className="wc-input" placeholder="Job Title" value={jobTitle} onChange={e => setJobTitle(e.target.value)} />
            <input className="wc-input" placeholder="Location" value={jobLocation} onChange={e => setJobLocation(e.target.value)} />
            <input className="wc-input" placeholder="Salary" value={jobSalary} onChange={e => setJobSalary(e.target.value)} />
            <select className="wc-input" value={jobCategory} onChange={e => setJobCategory(e.target.value)}>
              <option value="skilled">Skilled</option>
              <option value="nonskilled">Non-Skilled</option>
            </select>
            <select className="wc-input" value={jobType} onChange={e => setJobType(e.target.value)}>
              <option value="full-time">Full-Time</option>
              <option value="part-time">Part-Time</option>
              <option value="contract">Contract</option>
            </select>
            <WCButton variant="primary">Post Job</WCButton>
          </form>
          <h3 className="font-semibold mb-2">Your Job Listings</h3>
          <div className="max-h-96 overflow-y-auto">
            {filteredJobs.map(job => (
              <div key={job.id} className="border rounded p-3 flex justify-between items-center mb-2">
                <div>
                  <p className="font-semibold">{job.title}</p>
                  <p className="text-sm text-gray-600">{job.category} • {job.type} • {job.location}</p>
                </div>
                <div className="flex gap-2 items-center">
                  <span className="text-green-600 text-sm">{job.status}</span>
                  <WCButton variant="danger" onClick={() => handleDeleteJob(job.id)}>Delete</WCButton>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===== Employees Section ===== */}
        <section className="flex-1 flex flex-col gap-6">

          {/* Employee Requests */}
          <div className="bg-white rounded-xl shadow p-6 flex-1">
            <h2 className="wc-section-title mb-3">Employee Requests</h2>
            <div className="max-h-96 overflow-y-auto">
              {employeeRequests.length === 0 ? <p className="text-gray-500">No requests</p> :
                employeeRequests.map(emp => (
                  <div key={emp.email} className="border rounded p-3 flex justify-between items-center mb-2">
                    <p className="font-semibold">{emp.name} ({emp.role})</p>
                    <div className="flex gap-2">
                      <WCButton variant="secondary" onClick={() => setPreviewEmployee(emp)}>View Profile</WCButton>
                      <WCButton variant="primary" onClick={() => handleAcceptEmployee(emp)}>Accept</WCButton>
                      <WCButton variant="danger" onClick={() => handleRejectEmployee(emp.email, "request")}>Reject</WCButton>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>

          {/* Available Employees */}
          <div className="bg-white rounded-xl shadow p-6 flex-1">
            <h2 className="wc-section-title mb-3">Available Employees</h2>
            <div className="max-h-96 overflow-y-auto">
              {availableEmployees.length === 0 ? <p className="text-gray-500">No available employees</p> :
                availableEmployees.map(emp => (
                  <div key={emp.email} className="border rounded p-3 flex justify-between items-center mb-2">
                    <p className="font-semibold">{emp.name} ({emp.role})</p>
                    <div className="flex gap-2">
                      <WCButton variant="secondary" onClick={() => setPreviewEmployee(emp)}>View Profile</WCButton>
                      <WCButton variant="primary" onClick={() => handleSendRequest(emp)}>Send Request</WCButton>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>

          {/* Company Employees */}
          <div className="bg-white rounded-xl shadow p-6 flex-1">
            <h2 className="wc-section-title mb-3">Company Employees</h2>
            <select className="wc-input mb-3" value={filterEmployeeType} onChange={e => setFilterEmployeeType(e.target.value)}>
              <option value="all">All</option>
              <option value="skilled">Skilled</option>
              <option value="nonskilled">Non-Skilled</option>
            </select>
            <div className="max-h-96 overflow-y-auto">
              {filteredCompanyEmployees.length === 0 ? <p className="text-gray-500">No employees yet</p> :
                filteredCompanyEmployees.map(emp => (
                  <div key={emp.email} className="border p-3 rounded mb-2 flex flex-col md:flex-row justify-between gap-3">
                    <div className="flex flex-col gap-2">
                      <p className="font-semibold">{emp.name} ({emp.role})</p>
                      <input className="wc-input" placeholder="Job Title" value={emp.jobTitle} onChange={e => handleUpdateEmployee(emp.email, { jobTitle: e.target.value })} />
                      <input className="wc-input" placeholder="Salary" value={emp.salary} onChange={e => handleUpdateEmployee(emp.email, { salary: e.target.value })} />
                      <input className="wc-input" placeholder="Department" value={emp.department} onChange={e => handleUpdateEmployee(emp.email, { department: e.target.value })} />
                    </div>
                    <div className="flex items-center gap-2 mt-2 md:mt-0 flex-wrap">
                      <select className="wc-input" value={emp.status} onChange={e => handleUpdateEmployee(emp.email, { status: e.target.value })}>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="terminated">Terminated</option>
                      </select>
                      <WCButton variant="danger" onClick={() => handleDeleteEmployee(emp.email)}>Remove</WCButton>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        </section>
      </div>

      {/* Employee Preview Modal */}
      {previewEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full overflow-y-auto max-h-[90vh]">
            <h3 className="text-xl font-bold mb-2">{previewEmployee.name} ({previewEmployee.role})</h3>
            <p><b>Email:</b> {previewEmployee.email}</p>
            {previewEmployee.skills && <p><b>Skills:</b> {previewEmployee.skills}</p>}
            {previewEmployee.experience && <p><b>Experience:</b> {previewEmployee.experience}</p>}
            <div className="flex justify-end gap-3 mt-4 flex-wrap">
              <WCButton variant="primary" onClick={() => handleAcceptEmployee(previewEmployee)}>Accept</WCButton>
              <WCButton variant="danger" onClick={() => handleRejectEmployee(previewEmployee.email, employeeRequests.find(e => e.email === previewEmployee.email) ? "request" : "available")}>Reject</WCButton>
              <WCButton variant="secondary" onClick={() => setPreviewEmployee(null)}>Close</WCButton>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 text-center text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} WorkConnect. All rights reserved.</p>
        <p className="mt-1">Connecting Skilled & Non-Skilled Workers with Trusted Employers</p>
      </footer>
    </div>
  );
}
