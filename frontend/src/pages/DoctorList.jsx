import { useEffect, useState } from "react";
import axios from "axios";
import DoctorCard from "../components/DoctorCard";

export default function DoctorList() {
  const [doctors, setDoctors] = useState([]);

  // Fetch doctors from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/doctors")
      .then((res) => {
        console.log(res.data); // To check if data is coming
        setDoctors(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Available Doctors</h1>

      {doctors.length === 0 ? (
        <p>No doctors found. Please add dummy data.</p>
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {doctors.map((doc) => (
            <DoctorCard key={doc._id} doctor={doc} />
          ))}
        </div>
      )}
    </div>
  );
}
