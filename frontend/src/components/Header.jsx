import { Link } from "react-router-dom";

export default function Header() {
  return (
    <div className="p-4 bg-gray-100 flex gap-6 text-lg font-medium">
      <Link to="/">Doctors</Link>
      <Link to="/book">Book Appointment</Link>
      <Link to="/appointments">Appointments</Link>
    </div>
  );
}
