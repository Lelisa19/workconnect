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
    <div className="min-h-screen flex flex-col bg-white">
  <main className="flex-grow flex flex-col items-center justify-center px-4">

    <div className="
      grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl w-full
      bg-gray-100
      border border-gray-200
      rounded-2xl
      p-6
      shadow-lg
    ">
      {roles.map((item) => (
        <div
          key={item.role}
          onClick={() => navigate(item.path)}
          className="
            cursor-pointer
            bg-gray-900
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
            border border-gray-800
            text-yellow-400
          "
        >
          <div className="
            bg-yellow-400/10
            text-yellow-400
            p-5
            rounded-full
          ">
            {item.icon}
          </div>

          <h3 className="text-2xl font-semibold">
            {item.title}
          </h3>

          <p className="text-yellow-300/70 text-sm max-w-xs">
            {item.desc}
          </p>

          <span className="mt-2 text-yellow-400 font-medium">
            Continue →
          </span>
        </div>
      ))}
    </div>

  </main>
</div>

  );
}
