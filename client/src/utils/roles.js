import { Briefcase, Code, Users, Shield } from "lucide-react";

export const roles = [
  {
    role: "employer",
    title: "Employer",
    desc: "Post jobs and find the right workers",
    icon: <Briefcase size={36} />,
    path: "/login?role=employer",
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
    path: "/login?role=admin",
  },
];
