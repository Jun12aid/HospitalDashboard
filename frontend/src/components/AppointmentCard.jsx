import { Card } from "@/components/ui/card";

export default function AppointmentCard({ item }) {
  return (
    <Card className="p-4 shadow">
      <h2 className="font-bold">Patient: {item.patientName}</h2>
      <p>Doctor: {item.doctorId?.name}</p>
      <p>Date: {item.date}</p>
      <p>Time: {item.time}</p>
    </Card>
  );
}
