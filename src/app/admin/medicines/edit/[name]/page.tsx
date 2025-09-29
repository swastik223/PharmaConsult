import EditMedicineForm from "@/components/edit-medicine-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";

const medicines = [
  { name: "Paracetamol 500mg", category: "Painkiller", price: "₹25.00", stock: "in-stock", stockCount: 500, dosage: "1-2 tablets every 4-6 hours", description: "For fever and mild to moderate pain.", sideEffects: "Nausea, allergic reactions", createdAt: "2023-01-15T09:00:00.000Z" },
  { name: "Amoxicillin 250mg", category: "Antibiotic", price: "₹80.50", stock: "in-stock", stockCount: 250, dosage: "One capsule every 8 hours", description: "Bacterial infection treatment.", sideEffects: "Diarrhea, rash", createdAt: "2023-02-20T11:30:00.000Z" },
  { name: "Cetirizine 10mg", category: "Antihistamine", price: "₹45.00", stock: "low-stock", stockCount: 50, dosage: "One tablet daily", description: "For allergy symptoms.", sideEffects: "Drowsiness, dry mouth", createdAt: "2023-03-10T14:00:00.000Z" },
  { name: "Metformin 500mg", category: "Diabetes", price: "₹95.75", stock: "in-stock", stockCount: 300, dosage: "One tablet twice daily with meals", description: "Controls blood sugar levels.", sideEffects: "Nausea, stomach upset", createdAt: "2023-04-05T18:45:00.000Z" },
  { name: "Ibuprofen 200mg", category: "Painkiller", price: "₹35.00", stock: "out-of-stock", stockCount: 0, dosage: "1-2 tablets every 4-6 hours as needed", description: "Reduces inflammation and pain.", sideEffects: "Heartburn, dizziness", createdAt: "2023-05-25T08:20:00.000Z" },
  { name: "Aspirin 81mg", category: "Cardiovascular", dosage: "One tablet daily", description: "Helps prevent blood clots.", sideEffects: "Upset stomach, heartburn", price: "₹55.00", stock: "in-stock", stockCount: 400, createdAt: "2024-07-29T10:00:00.000Z" },
];

export default function EditMedicinePage({ params }: { params: { name: string } }) {
  const medicineName = decodeURIComponent(params.name);
  const medicine = medicines.find(m => m.name === medicineName);

  if (!medicine) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Medicine Not Found</CardTitle>
                <CardDescription>The medicine you are trying to edit does not exist.</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild>
                    <Link href="/admin/medicines">Back to Medicines</Link>
                </Button>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Edit Medicine</CardTitle>
        <CardDescription>Update the details for {medicine.name}.</CardDescription>
      </CardHeader>
      <CardContent>
        <EditMedicineForm medicine={medicine} />
      </CardContent>
    </Card>
  );
}
