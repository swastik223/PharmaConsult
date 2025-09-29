import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search } from "lucide-react";
import SuggestAlternativesForm from "@/components/suggest-alternatives-form";
import { ScrollArea } from "@/components/ui/scroll-area";

const medicines = [
  { name: "Paracetamol 500mg", category: "Painkiller", price: "₹25.00", stock: "in-stock" },
  { name: "Amoxicillin 250mg", category: "Antibiotic", price: "₹80.50", stock: "in-stock" },
  { name: "Cetirizine 10mg", category: "Antihistamine", price: "₹45.00", stock: "low-stock" },
  { name: "Metformin 500mg", category: "Diabetes", price: "₹95.75", stock: "in-stock" },
  { name: "Ibuprofen 200mg", category: "Painkiller", price: "₹35.00", stock: "out-of-stock" },
];

export default function MedicinesPage() {
  return (
    <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Medicine Catalog</CardTitle>
            <CardDescription>Search and browse available medicines.</CardDescription>
            <div className="relative pt-2">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search medicines..." className="pl-8" />
            </div>
          </CardHeader>
          <CardContent>
            <ScrollArea className="w-full whitespace-nowrap">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Availability</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {medicines.map((med) => (
                    <TableRow key={med.name}>
                        <TableCell className="font-medium">{med.name}</TableCell>
                        <TableCell>{med.category}</TableCell>
                        <TableCell>{med.price}</TableCell>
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
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
      <div>
        <SuggestAlternativesForm />
      </div>
    </div>
  );
}
