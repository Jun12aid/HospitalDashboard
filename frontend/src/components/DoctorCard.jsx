import { Card } from "@/components/ui/card";

export default function DoctorCard({ doctor }) {
  return (
    <Card className="p-4 shadow">
      <h2 className="font-bold text-xl">{doctor.name}</h2>
      <p className="text-gray-600">{doctor.specialization}</p>
      <p className="font-semibold mt-2">Fee: ₹{doctor.fee}</p>
    </Card>
  );
}
