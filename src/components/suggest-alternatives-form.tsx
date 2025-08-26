"use client";

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { suggestMedicineAlternatives, type SuggestMedicineAlternativesInput, type SuggestMedicineAlternativesOutput } from '@/ai/flows/suggest-medicine-alternatives';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Bot, Lightbulb, Loader2, Pill, AlertTriangle } from 'lucide-react';
import { Separator } from './ui/separator';

const formSchema = z.object({
  medicineName: z.string().min(2, { message: 'Medicine name must be at least 2 characters.' }),
  patientDescription: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
});

export default function SuggestAlternativesForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestMedicineAlternativesOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      medicineName: '',
      patientDescription: '',
    },
  });

  const onSubmit: SubmitHandler<SuggestMedicineAlternativesInput> = async (data) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await suggestMedicineAlternatives(data);
      setResult(response);
    } catch (err) {
      setError('Failed to get suggestions. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
            <Bot className="h-6 w-6 text-primary" />
            <CardTitle className="font-headline">AI-Powered Suggestions</CardTitle>
        </div>
        <CardDescription>Medicine out of stock? Our AI can suggest alternatives.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="medicineName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Unavailable Medicine</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Crocin 500mg" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="patientDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Patient Details & Symptoms</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 35-year-old male, history of allergies, suffering from fever and body ache."
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Getting Suggestions...
                </>
              ) : (
                <>
                  <Lightbulb className="mr-2 h-4 w-4" />
                  Suggest Alternatives
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {(result || error) && (
        <>
            <Separator className="my-4"/>
            <CardContent>
                {result && result.alternatives.length > 0 && (
                <div className="space-y-3">
                    <h3 className="font-semibold text-center">Suggested Alternatives</h3>
                    <ul className="space-y-2">
                    {result.alternatives.map((alt, index) => (
                        <li key={index} className="flex items-center gap-2 p-2 rounded-md bg-secondary">
                            <Pill className="h-4 w-4 text-primary" />
                            <span>{alt}</span>
                        </li>
                    ))}
                    </ul>
                </div>
                )}
                {result && result.alternatives.length === 0 && (
                    <p className="text-center text-sm text-muted-foreground">No alternatives found.</p>
                )}
                {error && (
                <div className="flex items-center justify-center gap-2 text-destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <p>{error}</p>
                </div>
                )}
            </CardContent>
        </>
      )}
    </Card>
  );
}
