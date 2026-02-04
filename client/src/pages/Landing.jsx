import { useNavigate } from "react-router-dom";
import { Briefcase, Code, Users, Shield } from "lucide-react";

export default function Landing() {
  const navigate = useNavigate();

  const roles = [
    {
      role: "employer",
      title: "Employer",
      desc: "Post jobs and find the right workers",
      icon: <Briefcase size={36} />,
      path: "/register?role=employer", // goes to employer registration
    },
    {
      role: "skilled",
      title: "Skilled Worker",
      desc: "Showcase skills and apply for professional jobs",
      icon: <Code size={36} />,
      path: "/register?role=skilled",
    },
    {
      role: "nonskilled",
      title: "Non-Skilled Worker",
      desc: "Find local jobs, shifts, and casual work",
      icon: <Users size={36} />,
      path: "/register?role=nonskilled",
    },
    {
      role: "admin",
      title: "Admin Login",
      desc: "Platform management and monitoring",
      icon: <Shield size={36} />,
      path: "/login?role=admin", // Admin does NOT have registration
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* HEADER */}
      <header className="flex justify-between items-center px-8 py-4 bg-white shadow-md">
        <h1 className="text-3xl font-extrabold text-blue-600">WorkConnect</h1>
        <p className="text-gray-500 hidden sm:block">
          Connecting skills to opportunities
        </p>
      </header>

      {/* MAIN */}
      <main className="flex-grow flex flex-col items-center justify-center px-4">
        <h2 className="text-4xl font-bold text-gray-800 mb-10">
          I am here to:
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl w-full">
          {roles.map((item) => (
            <div
              key={item.role}
              onClick={() => navigate(item.path)}
              className="
                cursor-pointer
                bg-white
                rounded-2xl
                p-8
                text-center
                shadow-md
                hover:shadow-xl
                hover:-translate-y-2
                transition-all
                duration-300
                flex
                flex-col
                items-center
                gap-5
                border border-gray-100
              "
            >
              <div className="bg-blue-100 text-blue-600 p-5 rounded-full">{item.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-800">{item.title}</h3>
              <p className="text-gray-500 text-sm max-w-xs">{item.desc}</p>
              <span className="mt-2 text-blue-600 font-medium">Continue →</span>
            </div>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer className="bg-white border-t py-4 text-center text-sm text-gray-600">
        <span className="mx-3 cursor-pointer hover:text-blue-600 transition">About</span>
        <span className="mx-3 cursor-pointer hover:text-blue-600 transition">Contact</span>
        <span className="mx-3 cursor-pointer hover:text-blue-600 transition">Privacy</span>
        <span
          className="mx-3 cursor-pointer text-blue-600 font-medium hover:underline"
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </footer>
    </div>
  );
}
