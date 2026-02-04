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
  const [companyName, setCompanyName] = useState("");
  const [companyDesc, setCompanyDesc] = useState("");
  const [companyIndustry, setCompanyIndustry] = useState("");
  const [companyLocation, setCompanyLocation] = useState("");
  const [companyLogo, setCompanyLogo] = useState(null);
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
  const [employeeRequests, setEmployeeRequests] = useState([
    { id: 1, name: "Alice", type: "skilled", email: "alice@email.com", skills: "React, Node.js", experience: "2 years" },
    { id: 2, name: "Bob", type: "nonskilled", email: "bob@email.com", skills: "Cleaning, Driving", experience: "3 years" },
  ]);

  const [availableEmployees, setAvailableEmployees] = useState([
    { id: 3, name: "Charlie", type: "skilled", email: "charlie@email.com", skills: "Python, Django", experience: "1 year" },
    { id: 4, name: "Diana", type: "nonskilled", email: "diana@email.com", skills: "Delivery, Cleaning", experience: "2 years" },
  ]);

  const [companyEmployees, setCompanyEmployees] = useState([]);
  const [previewEmployee, setPreviewEmployee] = useState(null);
  const [filterEmployeeType, setFilterEmployeeType] = useState("all");

  // ===== Load Local Storage =====
  useEffect(() => {
    const storedProfile = JSON.parse(localStorage.getItem("employer_profile"));
    if (storedProfile) {
      setCompanyName(storedProfile.name);
      setCompanyDesc(storedProfile.desc);
      setCompanyIndustry(storedProfile.industry);
      setCompanyLocation(storedProfile.location);
      setCompanyLogo(storedProfile.logo);
      setEditingProfile(false);
    }

    const storedJobs = JSON.parse(localStorage.getItem("workconnect_jobs")) || [];
    setJobs(storedJobs);

    const storedEmployees = JSON.parse(localStorage.getItem("company_employees")) || [];
    setCompanyEmployees(storedEmployees);
  }, []);

  // ===== Handlers =====
  const handleProfileSave = () => {
    const profile = {
      name: companyName,
      desc: companyDesc,
      industry: companyIndustry,
      location: companyLocation,
      logo: companyLogo,
    };
    localStorage.setItem("employer_profile", JSON.stringify(profile));
    setEditingProfile(false);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCompanyLogo(reader.result);
    reader.readAsDataURL(file);
  };

  const handlePostJob = (e) => {
    e.preventDefault();
    const employerEmail = JSON.parse(localStorage.getItem("workconnect_user"))?.email;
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
    const accepted = { ...emp, salary: "", jobTitle: "", department: "", status: "active" };
    const updated = [...companyEmployees, accepted];
    setCompanyEmployees(updated);
    localStorage.setItem("company_employees", JSON.stringify(updated));

    // remove from requests or available list
    setEmployeeRequests(employeeRequests.filter(e => e.id !== emp.id));
    setAvailableEmployees(availableEmployees.filter(e => e.id !== emp.id));
    setPreviewEmployee(null);
  };

  const handleRejectEmployee = (empId, from = "request") => {
    if (from === "request") setEmployeeRequests(employeeRequests.filter(e => e.id !== empId));
    if (from === "available") setAvailableEmployees(availableEmployees.filter(e => e.id !== empId));
    setPreviewEmployee(null);
  };

  const handleUpdateEmployee = (id, updates) => {
    const updated = companyEmployees.map(emp => emp.id === id ? { ...emp, ...updates } : emp);
    setCompanyEmployees(updated);
    localStorage.setItem("company_employees", JSON.stringify(updated));
  };

  const handleDeleteEmployee = (id) => {
    const updated = companyEmployees.filter(emp => emp.id !== id);
    setCompanyEmployees(updated);
    localStorage.setItem("company_employees", JSON.stringify(updated));
  };

  const filteredJobs = jobs.filter(job =>
    job.employerEmail === JSON.parse(localStorage.getItem("workconnect_user"))?.email &&
    job.title.toLowerCase().includes(searchJobs.toLowerCase())
  );

  const filteredCompanyEmployees =
    filterEmployeeType === "all"
      ? companyEmployees
      : companyEmployees.filter(e => e.type === filterEmployeeType);

  // ===== JSX =====
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 p-6">

      {/* ===== Profile (vertical) ===== */}
      <section className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg p-6 mb-8">
        {editingProfile ? (
          <>
            <h2 className="text-2xl font-bold mb-4">Company Profile Setup</h2>
            <div className="flex flex-col items-center mb-4">
              {companyLogo ? <img src={companyLogo} alt="logo" className="w-24 h-24 rounded-full" /> : <FaUserCircle size={90} className="text-gray-400" />}
              <input type="file" onChange={handleLogoUpload} className="mt-2" />
            </div>
            <input className="wc-input mb-2" placeholder="Company Name" value={companyName} onChange={e => setCompanyName(e.target.value)} />
            <input className="wc-input mb-2" placeholder="Industry" value={companyIndustry} onChange={e => setCompanyIndustry(e.target.value)} />
            <input className="wc-input mb-2" placeholder="Location" value={companyLocation} onChange={e => setCompanyLocation(e.target.value)} />
            <textarea className="wc-input mb-2" placeholder="Company Description" value={companyDesc} onChange={e => setCompanyDesc(e.target.value)} />
            <WCButton variant="primary" onClick={handleProfileSave}>Save Profile</WCButton>
          </>
        ) : (
          <div className="text-center">
            {companyLogo ? <img src={companyLogo} className="w-24 h-24 mx-auto rounded-full mb-2" /> : <FaUserCircle size={90} className="mx-auto text-gray-400 mb-2" />}
            <h2 className="text-2xl font-bold flex justify-center gap-2">{companyName} {verified && <FaCheckCircle className="text-blue-600" />}</h2>
            <p className="text-gray-600">{companyIndustry} • {companyLocation}</p>
            <p className="mt-2 text-gray-700">{companyDesc}</p>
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
        </section>

        {/* ===== Employees Section ===== */}
        <section className="flex-1 flex flex-col gap-6">

          {/* 1️⃣ Employee Requests */}
          <div className="bg-white rounded-xl shadow p-6 flex-1">
            <h2 className="wc-section-title mb-3">Employee Requests</h2>
            {employeeRequests.length === 0 ? <p className="text-gray-500">No requests</p> :
              employeeRequests.map(emp => (
                <div key={emp.id} className="border rounded p-3 flex justify-between items-center mb-2">
                  <div>
                    <p className="font-semibold">{emp.name} ({emp.type})</p>
                  </div>
                  <WCButton variant="secondary" onClick={() => setPreviewEmployee(emp)}>View Profile</WCButton>
                </div>
              ))
            }
          </div>

          {/* 2️⃣ Available Employees (Workfinders) */}
          <div className="bg-white rounded-xl shadow p-6 flex-1">
            <h2 className="wc-section-title mb-3">Available Workfinders</h2>
            {availableEmployees.length === 0 ? <p className="text-gray-500">No available workfinders</p> :
              availableEmployees.map(emp => (
                <div key={emp.id} className="border rounded p-3 flex justify-between items-center mb-2">
                  <div>
                    <p className="font-semibold">{emp.name} ({emp.type})</p>
                  </div>
                  <WCButton variant="secondary" onClick={() => setPreviewEmployee(emp)}>View Profile</WCButton>
                </div>
              ))
            }
          </div>

          {/* 3️⃣ Company Employees */}
          <div className="bg-white rounded-xl shadow p-6 flex-1">
            <h2 className="wc-section-title mb-3">Company Employees</h2>
            <select className="wc-input mb-3" value={filterEmployeeType} onChange={e => setFilterEmployeeType(e.target.value)}>
              <option value="all">All</option>
              <option value="skilled">Skilled</option>
              <option value="nonskilled">Non-Skilled</option>
            </select>
            {filteredCompanyEmployees.length === 0 ? <p className="text-gray-500">No employees yet</p> :
              filteredCompanyEmployees.map(emp => (
                <div key={emp.id} className="border p-3 rounded mb-2 flex flex-col md:flex-row justify-between gap-3">
                  <div className="flex flex-col gap-2">
                    <p className="font-semibold">{emp.name} ({emp.type})</p>
                    <input className="wc-input" placeholder="Job Title" value={emp.jobTitle} onChange={e => handleUpdateEmployee(emp.id, { jobTitle: e.target.value })} />
                    <input className="wc-input" placeholder="Salary" value={emp.salary} onChange={e => handleUpdateEmployee(emp.id, { salary: e.target.value })} />
                    <input className="wc-input" placeholder="Department" value={emp.department} onChange={e => handleUpdateEmployee(emp.id, { department: e.target.value })} />
                  </div>
                  <div className="flex items-center gap-2 mt-2 md:mt-0 flex-wrap">
                    <select className="wc-input" value={emp.status} onChange={e => handleUpdateEmployee(emp.id, { status: e.target.value })}>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="terminated">Terminated</option>
                    </select>
                    <WCButton variant="danger" onClick={() => handleDeleteEmployee(emp.id)}>Remove</WCButton>
                  </div>
                </div>
              ))
            }
          </div>
        </section>
      </div>

      {/* ===== Employee Preview Modal ===== */}
      {previewEmployee && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 max-w-md w-full overflow-y-auto max-h-[90vh]">
            <h3 className="text-xl font-bold mb-2">{previewEmployee.name} ({previewEmployee.type})</h3>
            <p><b>Email:</b> {previewEmployee.email}</p>
            <p><b>Skills:</b> {previewEmployee.skills}</p>
            <p><b>Experience:</b> {previewEmployee.experience}</p>
            <div className="flex justify-end gap-3 mt-4 flex-wrap">
              <WCButton variant="primary" onClick={() => handleAcceptEmployee(previewEmployee)}>Accept</WCButton>
              <WCButton variant="danger" onClick={() => handleRejectEmployee(previewEmployee.id, employeeRequests.find(e => e.id === previewEmployee.id) ? "request" : "available")}>Reject</WCButton>
              <WCButton variant="secondary" onClick={() => setPreviewEmployee(null)}>Close</WCButton>
            </div>
          </div>
        </div>
      )}

      {/* ===== Footer ===== */}
      <footer className="mt-12 text-center text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} WorkConnect. All rights reserved.</p>
        <p className="mt-1">Connecting Skilled & Non-Skilled Workers with Trusted Employers</p>
      </footer>
    </div>
  );
}
