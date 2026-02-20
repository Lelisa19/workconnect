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
    <div className="min-h-screen flex flex-col bg-gray-50">
  <main className="flex-grow flex flex-col items-center justify-center px-6">
    
    {/* HERO TEXT */}
    <div className="text-center mb-14">
      <h1 className="text-5xl font-bold text-gray-900 mb-4">
        Welcome to <span className="text-blue-600">WorkConnect</span>
      </h1>
      <p className="text-gray-500 text-lg">
        Connecting employers with the right workforce
      </p>
    </div>

    {/* ROLE SELECTION */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl w-full">
      {roles.map((item) => (
        <div
          key={item.role}
          onClick={() => navigate(item.path)}
          className="
            group
            cursor-pointer
            bg-white
            rounded-2xl
            p-7
            text-left
            shadow-sm
            hover:shadow-lg
            transition-all
            duration-300
            border border-gray-100
            hover:border-blue-100
          "
        >
          <div className="flex items-start gap-4">
            
            {/* ICON */}
            <div className="
              bg-blue-50
              text-blue-600
              p-3
              rounded-xl
              group-hover:bg-blue-600
              group-hover:text-white
              transition-all
            ">
              {item.icon}
            </div>

            {/* TEXT */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm mt-1">
                {item.desc}
              </p>

              <div className="
                mt-3
                text-blue-600
                text-sm
                font-medium
                group-hover:translate-x-1
                transition-all
              ">
                Continue →
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </main>
</div>
);
}