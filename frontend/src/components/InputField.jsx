import { Input } from "@/components/ui/input";

export default function InputField({ label, ...props }) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">{label}</label>
      <Input {...props} />
    </div>
  );
}
