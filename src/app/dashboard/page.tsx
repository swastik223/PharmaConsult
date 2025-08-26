import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, FileText, PlusCircle } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome back!</h1>
        <p className="text-muted-foreground">Here's a summary of your health dashboard.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Consultations</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">
              Your next appointment is in 3 days.
            </p>
          </CardContent>
          <CardContent>
            <Button asChild className='w-full'>
              <Link href="/dashboard/consultations">
                <PlusCircle className="mr-2 h-4 w-4" /> Book New Consultation
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Prescriptions</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground">
              2 prescriptions need a refill soon.
            </p>
          </CardContent>
          <CardContent>
             <Button asChild variant="outline" className='w-full'>
              <Link href="/dashboard/profile">
                Manage Prescriptions
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Recent Activity</CardTitle>
          <CardDescription>A log of your recent consultations and prescription updates.</CardDescription>
        </CardHeader>
        <CardContent>
           <p className="text-muted-foreground text-sm">No recent activity.</p>
        </CardContent>
      </Card>

    </div>
  );
}
