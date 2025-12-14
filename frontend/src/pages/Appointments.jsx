import { useEffect, useState } from "react";
import axios from "axios";
import AppointmentCard from "../components/AppointmentCard";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/appointments")
      .then(res => setAppointments(res.data));
  }, []);

  return (
    <div className="grid grid-cols-2 gap-4">
      {appointments.map(item => (
        <AppointmentCard key={item._id} item={item} />
      ))}
    </div>
  );
}
