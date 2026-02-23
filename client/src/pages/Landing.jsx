import { useNavigate } from "react-router-dom";
import { Briefcase, Code, Users, Shield } from "lucide-react";

export default function Landing() {
  const navigate = useNavigate();

  const roles = [
    {
      role: "employer",
      title: "Employer",
      desc: "Post jobs and find the right workers",
      icon: <Briefcase size={32} />,
      path: "/login?role=employer",
      color: "blue",
    },
    {
      role: "skilled",
      title: "Skilled Worker",
      desc: "Showcase skills and apply for professional jobs",
      icon: <Code size={32} />,
      path: "/login?role=skilled",
      color: "green",
    },
    {
      role: "nonskilled",
      title: "Non-Skilled Worker",
      desc: "Find local jobs, shifts, and casual work",
      icon: <Users size={32} />,
      path: "/login?role=nonskilled",
      color: "amber",
    },
    {
      role: "admin",
      title: "Admin Login",
      desc: "Platform management and monitoring",
      icon: <Shield size={32} />,
      path: "/login?role=admin",
      color: "gray",
    },
  ];

  const colorStyles = {
    blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600",
    green: "bg-green-50 text-green-600 group-hover:bg-green-600",
    amber: "bg-amber-50 text-amber-600 group-hover:bg-amber-500",
    gray: "bg-gray-100 text-gray-600 group-hover:bg-gray-800",
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 via-white to-blue-50">
      <main className="flex-grow flex flex-col items-center justify-center px-6">

        {/* HERO */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold text-gray-900 tracking-tight">
            Welcome to <span className="text-blue-600">WorkConnect</span>
          </h1>
          <p className="text-gray-500 text-lg mt-4">
            Find opportunities. Hire talent. Work smarter.
          </p>
        </div>

        {/* ROLE GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-5xl w-full">
          {roles.map((item) => (
            <div
              key={item.role}
              onClick={() => navigate(item.path)}
              className="
                group
                cursor-pointer
                rounded-2xl
                bg-white/80
                backdrop-blur
                border border-gray-100
                shadow-sm
                hover:shadow-xl
                hover:-translate-y-1
                transition-all
                duration-300
                p-7
              "
            >
              <div className="flex items-start gap-4">

                {/* ICON */}
                <div
                  className={`
                    flex items-center justify-center
                    w-12 h-12
                    rounded-xl
                    transition-all
                    duration-300
                    group-hover:text-white
                    ${colorStyles[item.color]}
                  `}
                >
                  {item.icon}
                </div>

                {/* TEXT */}
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                    {item.desc}
                  </p>

                  <div className="
                    mt-4
                    text-sm
                    font-medium
                    text-blue-600
                    group-hover:translate-x-1
                    transition-transform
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