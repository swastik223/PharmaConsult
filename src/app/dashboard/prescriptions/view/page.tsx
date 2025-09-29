import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Download, FileText, Calendar, User, Microscope } from "lucide-react";
import Link from "next/link";

export default function ViewPrescriptionPage() {
  const prescription = {
    id: "1",
    title: "Follow-up with Dr. Smith",
    fileName: "prescription_2024-07-21.pdf",
    uploadDate: "2024-07-21",
    doctor: "Dr. Jane Smith",
    patient: "John Doe",
    dateIssued: "2024-07-20",
    fileUrl: "/placeholders/prescription.pdf" 
  };

  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <CardTitle className="font-headline flex items-center gap-2">
            <FileText className="w-6 h-6" />
            {prescription.title}
          </CardTitle>
          <CardDescription>
            Uploaded on {new Date(prescription.uploadDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </CardDescription>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>
          <Button asChild>
            <Link href="/dashboard/profile">Back to Profile</Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg font-headline">Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-muted-foreground" />
                        <div>
                            <p className="text-sm text-muted-foreground">Patient</p>
                            <p className="font-medium">{prescription.patient}</p>
                        </div>
                    </div>
                     <div className="flex items-center gap-3">
                        <Microscope className="w-5 h-5 text-muted-foreground" />
                        <div>
                            <p className="text-sm text-muted-foreground">Prescribing Doctor</p>
                            <p className="font-medium">{prescription.doctor}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-muted-foreground" />
                        <div>
                            <p className="text-sm text-muted-foreground">Date Issued</p>
                            <p className="font-medium">{new Date(prescription.dateIssued).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-muted-foreground" />
                        <div>
                            <p className="text-sm text-muted-foreground">File Name</p>
                            <p className="font-medium">{prescription.fileName}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-2">
            <Card className="h-full">
                 <CardHeader>
                    <CardTitle className="text-lg font-headline">Prescription Viewer</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="aspect-[3/4] w-full bg-muted rounded-md flex items-center justify-center">
                         <p className="text-muted-foreground">PDF viewer would be here</p>
                    </div>
                </CardContent>
            </Card>
        </div>
      </CardContent>
    </Card>
  );
}
