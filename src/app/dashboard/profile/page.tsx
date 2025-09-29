import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { File, Upload } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import UploadPrescriptionForm from "@/components/upload-prescription-form";
import Link from "next/link";


export default function ProfilePage() {
  return (
    <div className="grid gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Personal Information</CardTitle>
          <CardDescription>Update your personal details here.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" defaultValue="John Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="john.doe@example.com" disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" type="tel" defaultValue="+1 234 567 890" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth</Label>
              <Input id="dob" type="date" defaultValue="1990-01-01" />
            </div>
          </div>
        </CardContent>
        <CardContent>
          <Button>Save Changes</Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">My Prescriptions</CardTitle>
          <CardDescription>Manage your uploaded prescriptions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="border rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <File className="h-6 w-6 text-primary flex-shrink-0"/>
                    <div>
                        <p className="font-medium">prescription_2024-07-21.pdf</p>
                        <p className="text-sm text-muted-foreground">Uploaded on Jul 21, 2024</p>
                    </div>
                </div>
                <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
                  <Link href="/dashboard/prescriptions/view">View</Link>
                </Button>
            </div>
             <div className="border rounded-lg p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <File className="h-6 w-6 text-primary flex-shrink-0"/>
                    <div>
                        <p className="font-medium">dr_adams_visit.jpg</p>
                        <p className="text-sm text-muted-foreground">Uploaded on Jul 20, 2024</p>
                    </div>
                </div>
                <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
                  <Link href="/dashboard/prescriptions/view">View</Link>
                </Button>
            </div>
        </CardContent>
        <CardContent>
            <Dialog>
                <DialogTrigger asChild>
                    <Button variant="default">
                        <Upload className="mr-2 h-4 w-4" />
                        Upload New Prescription
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Upload Prescription</DialogTitle>
                        <DialogDescription>
                            Select a file from your device to upload.
                        </DialogDescription>
                    </DialogHeader>
                    <UploadPrescriptionForm />
                </DialogContent>
            </Dialog>
        </CardContent>
      </Card>
    </div>
  );
}
