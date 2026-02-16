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
      path: "/login?role=employer", // now goes to login first
    },
    {
      role: "skilled",
      title: "Skilled Worker",
      desc: "Showcase skills and apply for professional jobs",
      icon: <Code size={36} />,
      path: "/login?role=skilled",
    },
    {
      role: "nonskilled",
      title: "Non-Skilled Worker",
      desc: "Find local jobs, shifts, and casual work",
      icon: <Users size={36} />,
      path: "/login?role=nonskilled",
    },
    {
      role: "admin",
      title: "Admin Login",
      desc: "Platform management and monitoring",
      icon: <Shield size={36} />,
      path: "/login?role=admin", // admin still goes to login only
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* HEADER */}
      
      {/* MAIN */}
      <main className="flex-grow flex flex-col items-center justify-center px-4">
        <h2 className="text-4xl font-bold text-gray-800 mb-10"></h2>
<div className="
  grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl w-full
  bg-black/30
  backdrop-blur-lg
  border border-white/10
  rounded-2xl
  p-6
  shadow-2xl
">
  {roles.map((item) => (
    <div
      key={item.role}
      onClick={() => navigate(item.path)}
      className="
        cursor-pointer
        bg-black/40
        backdrop-blur-md
        rounded-2xl
        p-8
        text-center
        shadow-lg
        hover:shadow-2xl
        hover:-translate-y-2
        transition-all
        duration-300
        flex
        flex-col
        items-center
        gap-5
        border border-white/10
        text-white
      "
    >
      <div className="
        bg-blue-500/20
        text-blue-400
        p-5
        rounded-full
      ">
        {item.icon}
      </div>

      <h3 className="text-2xl font-semibold">
        {item.title}
      </h3>

      <p className="text-gray-400 text-sm max-w-xs">
        {item.desc}
      </p>

      <span className="mt-2 text-blue-400 font-medium">
        Continue →
      </span>
    </div>
  ))}
</div>


      </main>

              <h2 className="text-4xl font-bold text-gray-800 mb-10"></h2>

    </div>
  );
}
