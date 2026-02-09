import { FaUserCircle } from "react-icons/fa";

export default function Avatar({ src, size = 50 }) {
  return src ? <img src={src} className={`w-${size} h-${size} rounded-full`} /> : <FaUserCircle size={size} />;
}
