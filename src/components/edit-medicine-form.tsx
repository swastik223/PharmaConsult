"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Save } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ScrollArea } from './ui/scroll-area';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  category: z.string().min(2, { message: 'Category must be at least 2 characters.' }),
  dosage: z.string().min(2, { message: 'Dosage is required.' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  sideEffects: z.string().min(10, { message: 'Side effects must be at least 10 characters.' }),
  price: z.string().regex(/^\₹?\d+(\.\d{1,2})?$/, { message: 'Invalid price format.' }),
  stockCount: z.coerce.number().min(0, { message: 'Stock count must be a positive number.' }),
  stock: z.enum(['in-stock', 'low-stock', 'out-of-stock']),
});

type EditMedicineFormValues = z.infer<typeof formSchema>;

type Medicine = {
  name: string;
  category: string;
  price: string;
  stock: 'in-stock' | 'low-stock' | 'out-of-stock';
  stockCount: number;
  dosage: string;
  description: string;
  sideEffects: string;
}

export default function EditMedicineForm({ medicine }: { medicine: Medicine }) {
  const [loading, setLoading] = useState(false);

  const form = useForm<EditMedicineFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: medicine,
  });

  const onSubmit: SubmitHandler<EditMedicineFormValues> = async (data) => {
    setLoading(true);
    console.log(data);
    // Here you would typically handle the form submission, e.g., by calling an API to update the medicine.
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <ScrollArea className="h-96 w-full">
            <div className="space-y-4 p-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Medicine Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Paracetamol 500mg" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Category</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Painkiller" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                <FormField
                control={form.control}
                name="dosage"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Dosage</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., 1-2 tablets every 4-6 hours" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                        <Textarea placeholder="e.g., For fever and mild to moderate pain." {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="sideEffects"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Side Effects</FormLabel>
                    <FormControl>
                        <Textarea placeholder="e.g., Nausea, allergic reactions" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                        control={form.control}
                        name="price"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Price</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., ₹25.00" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="stockCount"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Stock Count</FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="e.g., 500" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="stock"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Availability</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select stock status" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="in-stock">In Stock</SelectItem>
                                        <SelectItem value="low-stock">Low Stock</SelectItem>
                                        <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
            </div>
        </ScrollArea>
        <div className="flex justify-end pt-4">
            <Button type="submit" disabled={loading}>
            {loading ? (
                <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Updating...
                </>
            ) : (
                <>
                <Save className="mr-2 h-4 w-4" />
                Update Medicine
                </>
            )}
            </Button>
        </div>
      </form>
    </Form>
  );
}
