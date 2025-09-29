
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Filter } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import placeholderImages from '@/lib/placeholder-images.json';

const equipments = [
  { name: 'Digital Thermometer', category: 'Diagnostic', price: '₹450.00', image: placeholderImages.equipment1 },
  { name: 'Blood Pressure Monitor', category: 'Diagnostic', price: '₹2,500.00', image: placeholderImages.equipment2 },
  { name: 'Glucometer', category: 'Diagnostic', price: '₹1,200.00', image: placeholderImages.equipment3 },
  { name: 'Nebulizer', category: 'Respiratory', price: '₹3,000.00', image: placeholderImages.equipment4 },
  { name: 'Wheelchair', category: 'Mobility', price: '₹8,500.00', image: placeholderImages.equipment5 },
  { name: 'Stethoscope', category: 'Diagnostic', price: '₹1,800.00', image: placeholderImages.equipment6 },
];

export default function EquipmentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Pharmacy Equipment</CardTitle>
          <CardDescription>Browse and search for medical equipment.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search equipment by name..." className="pl-8" />
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="w-full sm:w-auto">
                  <Filter className="mr-2 h-4 w-4" />
                  Filter by Category
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Category</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuCheckboxItem checked>Diagnostic</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Respiratory</DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem>Mobility</DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {equipments.map((item) => (
              <Card key={item.name}>
                <CardContent className="p-0">
                  <Image
                    src={item.image.src}
                    alt={item.name}
                    width={item.image.width}
                    height={item.image.height}
                    data-ai-hint={item.image['data-ai-hint']}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                </CardContent>
                <CardHeader className="p-4">
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                  <CardDescription>{item.category}</CardDescription>
                </CardHeader>
                <CardContent className="p-4 flex items-center justify-between">
                  <p className="font-semibold text-lg">{item.price}</p>
                  <Button size="sm">Add to Cart</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
