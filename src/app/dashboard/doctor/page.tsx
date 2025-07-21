import { PatientTable } from "@/components/dashboard/patient-table";
import { patients } from "@/lib/mock-data";

export default function DoctorDashboardPage() {
  // In a real app, you'd fetch patients for the logged-in doctor
  const doctorPatients = patients;

  return (
    <div className="container mx-auto py-10">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">Doctor Dashboard</h1>
        <p className="text-muted-foreground">
          View and manage your patients' health information.
        </p>
      </div>
      <div className="mt-8">
        <PatientTable patients={doctorPatients} />
      </div>
    </div>
  );
}
