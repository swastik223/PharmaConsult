import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MoreHorizontal, PlusCircle, Search } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import AddUserForm from "@/components/add-user-form";
import { ScrollArea } from "@/components/ui/scroll-area";

const users = [
  { id: 1, name: "John Doe", email: "john.doe@example.com", role: "patient", status: "active", lastLogin: "2024-07-28" },
  { id: 2, name: "Jane Smith", email: "jane.smith@example.com", role: "patient", status: "active", lastLogin: "2024-07-27" },
  { id: 3, name: "Dr. Emily Carter", email: "emily.carter@example.com", role: "pharmacist", status: "active", lastLogin: "2024-07-28" },
  { id: 4, name: "Admin User", email: "admin@example.com", role: "admin", status: "active", lastLogin: "2024-07-28" },
  { id: 5, name: "Mark Johnson", email: "mark.johnson@example.com", role: "patient", status: "inactive", lastLogin: "2024-05-12" },
];

export default function AdminUsersPage() {
  return (
    <Card>
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
                <CardTitle className="font-headline">Manage Users</CardTitle>
                <CardDescription>View, edit, and manage user accounts.</CardDescription>
            </div>
            <Dialog>
                <DialogTrigger asChild>
                    <Button className="w-full md:w-auto">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add New User
                    </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Add New User</DialogTitle>
                        <DialogDescription>
                            Fill out the form below to add a new user.
                        </DialogDescription>
                    </DialogHeader>
                    <AddUserForm />
                </DialogContent>
            </Dialog>
        </CardHeader>
        <CardContent>
            <div className="relative mb-4">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search users by name or email..." className="pl-8" />
            </div>
            <ScrollArea className="w-full whitespace-nowrap">
                <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Login</TableHead>
                    <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.map((user) => (
                    <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>
                            <Badge variant={user.role === 'admin' ? 'destructive' : 'secondary'}>
                                {user.role}
                            </Badge>
                        </TableCell>
                        <TableCell>
                            <Badge
                                className={user.status === 'active' ? 'bg-green-500/20 text-green-700' : 'bg-gray-500/20 text-gray-600'}
                            >
                                {user.status}
                            </Badge>
                        </TableCell>
                        <TableCell>{user.lastLogin}</TableCell>
                        <TableCell>
                            <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem>Edit User</DropdownMenuItem>
                                <DropdownMenuItem>Reset Password</DropdownMenuItem>
                                <DropdownMenuItem className="text-destructive">Deactivate User</DropdownMenuItem>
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
