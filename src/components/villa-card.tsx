import Image from "next/image";
import type { Villa } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "./ui/badge";
import { BedDouble, Bath, MapPin, Wifi, Wind, Car, UtensilsCrossed } from "lucide-react";

const amenityIcons: { [key: string]: React.ReactNode } = {
  'Pool': <Wind className="w-4 h-4" />,
  'WiFi': <Wifi className="w-4 h-4" />,
  'Air Conditioning': <Wind className="w-4 h-4" />,
  'Parking': <Car className="w-4 h-4" />,
  'Kitchen': <UtensilsCrossed className="w-4 h-4" />,
};


export function VillaCard({ villa }: { villa: Villa }) {
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader className="p-0">
        <div className="relative">
          <Image
            src={villa.imageUrl}
            alt={`Image of ${villa.name}`}
            width={800}
            height={600}
            className="w-full h-56 object-cover"
            data-ai-hint={villa.imageHint}
          />
           <Badge variant="secondary" className="absolute top-4 right-4 text-lg">
              ${villa.pricePerNight}/night
            </Badge>
        </div>
        <div className="p-6 pb-2">
          <CardTitle className="font-headline text-2xl mb-2">{villa.name}</CardTitle>
          <div className="flex items-center text-muted-foreground text-sm">
            <MapPin className="w-4 h-4 mr-2" />
            <span>{villa.location}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-6 pt-0">
        <p className="text-muted-foreground mb-4 h-10">{villa.description.substring(0, 80)}...</p>
        <div className="flex justify-between items-center border-t pt-4">
          <div className="flex gap-4 text-sm">
            <div className="flex items-center gap-2">
              <BedDouble className="w-5 h-5 text-primary" />
              <span>{villa.bedrooms}</span>
            </div>
            <div className="flex items-center gap-2">
              <Bath className="w-5 h-5 text-primary" />
              <span>{villa.bathrooms}</span>
            </div>
          </div>
          <div className="flex gap-3">
             {villa.amenities.slice(0, 3).map((amenity) => (
               <div key={amenity} className="text-muted-foreground" title={amenity}>
                 {amenityIcons[amenity]}
               </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
