import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import AddMedicineForm from "@/components/add-medicine-form";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";

const medicines = [
  { name: "Paracetamol 500mg", category: "Painkiller", price: "₹25.00", stock: "in-stock", stockCount: 500, dosage: "1-2 tablets every 4-6 hours", description: "For fever and mild to moderate pain.", sideEffects: "Nausea, allergic reactions", createdAt: "2023-01-15T09:00:00.000Z" },
  { name: "Amoxicillin 250mg", category: "Antibiotic", price: "₹80.50", stock: "in-stock", stockCount: 250, dosage: "One capsule every 8 hours", description: "Bacterial infection treatment.", sideEffects: "Diarrhea, rash", createdAt: "2023-02-20T11:30:00.000Z" },
  { name: "Cetirizine 10mg", category: "Antihistamine", price: "₹45.00", stock: "low-stock", stockCount: 50, dosage: "One tablet daily", description: "For allergy symptoms.", sideEffects: "Drowsiness, dry mouth", createdAt: "2023-03-10T14:00:00.000Z" },
  { name: "Metformin 500mg", category: "Diabetes", price: "₹95.75", stock: "in-stock", stockCount: 300, dosage: "One tablet twice daily with meals", description: "Controls blood sugar levels.", sideEffects: "Nausea, stomach upset", createdAt: "2023-04-05T18:45:00.000Z" },
  { name: "Ibuprofen 200mg", category: "Painkiller", price: "₹35.00", stock: "out-of-stock", stockCount: 0, dosage: "1-2 tablets every 4-6 hours as needed", description: "Reduces inflammation and pain.", sideEffects: "Heartburn, dizziness", createdAt: "2023-05-25T08:20:00.000Z" },
  { name: "Aspirin 81mg", category: "Cardiovascular", dosage: "One tablet daily", description: "Helps prevent blood clots.", sideEffects: "Upset stomach, heartburn", price: "₹55.00", stock: "in-stock", stockCount: 400, createdAt: "2024-07-29T10:00:00.000Z" },
];

export default function AdminMedicinesPage() {
  return (
    <Card>
      <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
            <CardTitle className="font-headline">Manage Medicines</CardTitle>
            <CardDescription>Add, edit, and manage medicine inventory.</CardDescription>
        </div>
        <Dialog>
            <DialogTrigger asChild>
                <Button className="w-full md:w-auto">
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add New Medicine
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                    <DialogTitle>Add New Medicine</DialogTitle>
                    <DialogDescription>
                        Fill out the form below to add a new medicine to the inventory.
                    </DialogDescription>
                </DialogHeader>
                <AddMedicineForm />
            </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="relative mb-4">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search medicines by name or category..." className="pl-8" />
        </div>
        <ScrollArea className="w-full whitespace-nowrap">
            <Table>
            <TableHeader>
                <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock Count</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {medicines.map((med) => (
                <TableRow key={med.name}>
                    <TableCell className="font-medium">{med.name}</TableCell>
                    <TableCell>{med.category}</TableCell>
                    <TableCell>{med.price}</TableCell>
                    <TableCell>{med.stockCount}</TableCell>
                    <TableCell>
                    <Badge
                        variant={
                        med.stock === "in-stock" ? "default"
                        : med.stock === "low-stock" ? "secondary"
                        : "destructive"
                        }
                        className={
                            med.stock === "in-stock" ? 'bg-green-500/20 text-green-700 dark:text-green-400'
                            : med.stock === 'low-stock' ? 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-400'
                            : 'bg-red-500/20 text-red-700 dark:text-red-400'
                        }
                    >
                        {med.stock.replace("-", " ")}
                    </Badge>
                    </TableCell>
                    <TableCell>
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem asChild>
                                <Link href={`/admin/medicines/edit/${encodeURIComponent(med.name)}`}>Edit</Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem>Update Stock</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                        </DropdownMenu>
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
