import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, Video } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import BookConsultationForm from "@/components/book-consultation-form";

const consultations = [
  { id: 1, doctor: "Dr. Emily Carter", specialization: "Cardiologist", date: "2024-08-15", time: "10:00 AM", status: "upcoming" },
  { id: 2, doctor: "Dr. Ben Adams", specialization: "Dermatologist", date: "2024-07-20", time: "02:30 PM", status: "completed" },
  { id: 3, doctor: "Dr. Sarah Lee", specialization: "General Physician", date: "2024-07-10", time: "11:00 AM", status: "completed" },
  { id: 4, doctor: "Dr. Michael Chen", specialization: "Pediatrician", date: "2024-08-18", time: "04:00 PM", status: "upcoming" },
];

export default function ConsultationsPage() {
  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <CardTitle className="font-headline">My Consultations</CardTitle>
          <CardDescription>View your appointment history and upcoming sessions.</CardDescription>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full md:w-auto">
              <PlusCircle className="mr-2 h-4 w-4" />
              Book New Consultation
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Book a Consultation</DialogTitle>
              <DialogDescription>
                Fill out the form below to schedule a new appointment.
              </DialogDescription>
            </DialogHeader>
            <BookConsultationForm />
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <ScrollArea className="w-full whitespace-nowrap">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Doctor</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {consultations.map((consult) => (
                <TableRow key={consult.id}>
                    <TableCell>
                    <div className="font-medium">{consult.doctor}</div>
                    <div className="text-sm text-muted-foreground">{consult.specialization}</div>
                    </TableCell>
                    <TableCell>{consult.date}</TableCell>
                    <TableCell>{consult.time}</TableCell>
                    <TableCell>
                    <Badge
                        variant={consult.status === "upcoming" ? "default" : "secondary"}
                        className={consult.status === 'upcoming' ? 'bg-blue-500/20 text-blue-700 dark:text-blue-400' : 'bg-gray-500/20 text-gray-600 dark:text-gray-400'}
                    >
                        {consult.status}
                    </Badge>
                    </TableCell>
                    <TableCell>
                    {consult.status === 'upcoming' ? (
                        <Button variant="outline" size="sm">
                        <Video className="mr-2 h-4 w-4" />
                        Join Call
                        </Button>
                    ) : (
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>View Prescription</DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
                    )}
                    </TableCell>
                </TableRow>
                ))}
            </TableBody>
            </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
