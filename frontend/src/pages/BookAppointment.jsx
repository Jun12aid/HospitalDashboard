import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectTrigger, 
  SelectValue, 
  SelectContent, 
  SelectItem 
} from "@/components/ui/select";
import InputField from "../components/InputField";

export default function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    doctorId: "",
    date: "",
    time: ""
  });

  useEffect(() => {
    axios.get("http://localhost:5000/api/doctors")
      .then(res => setDoctors(res.data));
  }, []);

  const handleSubmit = () => {
    if (!form.doctorId) {
      alert("Please select a doctor!");
      return;
    }

    axios.post("http://localhost:5000/api/appointments", form)
      .then(() => alert("Appointment Booked Successfully"));
  };

  return (
    <div className="max-w-md mx-auto space-y-4">

      <InputField
        label="Patient Name"
        placeholder="Enter name"
        onChange={(e) => setForm({ ...form, patientName: e.target.value })}
      />

      {/* ✅ FIXED SHADCN SELECT BLOCK */}
      <div className="space-y-1">
        <label className="text-sm font-medium">Select Doctor</label>

        <Select onValueChange={(value) => setForm({ ...form, doctorId: value })}>
          
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Choose a doctor" />
          </SelectTrigger>

          <SelectContent>
            {doctors.map((d) => (
              <SelectItem key={d._id} value={d._id}>
                {d.name}
              </SelectItem>
            ))}
          </SelectContent>

        </Select>
      </div>

      <InputField
        label="Date"
        type="date"
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      <InputField
        label="Time"
        type="time"
        onChange={(e) => setForm({ ...form, time: e.target.value })}
      />

      <Button className="w-full" onClick={handleSubmit}>
        Book Appointment
      </Button>
    </div>
  );
}
