"use client";

import { useState, useMemo } from 'react';
import { villas, amenities as amenityOptions } from "@/lib/data";
import { VillaCard } from "../villa-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from '../ui/checkbox';
import { Button } from '../ui/button';

export function VillaShowcase() {
  const [location, setLocation] = useState("");
  const [price, setPrice] = useState([1000]);
  const [bedrooms, setBedrooms] = useState("0");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  
  const clearFilters = () => {
    setLocation("");
    setPrice([1000]);
    setBedrooms("0");
    setSelectedAmenities([]);
  }

  const filteredVillas = useMemo(() => {
    return villas.filter((villa) => {
      const locationMatch = location === "" || villa.location.toLowerCase().includes(location.toLowerCase());
      const priceMatch = villa.pricePerNight <= price[0];
      const bedroomMatch = bedrooms === "0" || villa.bedrooms >= parseInt(bedrooms);
      const amenitiesMatch = selectedAmenities.length === 0 || selectedAmenities.every(a => villa.amenities.includes(a as any));
      
      return locationMatch && priceMatch && bedroomMatch && amenitiesMatch;
    });
  }, [location, price, bedrooms, selectedAmenities]);

  const handleAmenityChange = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  return (
    <section id="villas" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Exclusive Villas</h2>
          <p className="text-muted-foreground mt-2">Search for your perfect stay from our curated collection.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 items-start p-6 bg-card rounded-lg shadow-sm">
            <div className="col-span-1 md:col-span-4 font-headline text-xl">Filter Villas</div>
            <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" placeholder="e.g., Bali, Indonesia" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="price">Max Price: ${price[0]}</Label>
                <Slider id="price" min={100} max={1000} step={50} value={price} onValueChange={setPrice} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="bedrooms">Min Bedrooms</Label>
                <Select value={bedrooms} onValueChange={setBedrooms}>
                    <SelectTrigger id="bedrooms">
                        <SelectValue placeholder="Any" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="0">Any</SelectItem>
                        <SelectItem value="1">1</SelectItem>
                        <SelectItem value="2">2</SelectItem>
                        <SelectItem value="3">3</SelectItem>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="5">5+</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                 <Label>Amenities</Label>
                 <div className="grid grid-cols-2 gap-2 pt-2">
                    {amenityOptions.map(amenity => (
                        <div key={amenity.id} className="flex items-center space-x-2">
                            <Checkbox 
                                id={amenity.id} 
                                checked={selectedAmenities.includes(amenity.label)}
                                onCheckedChange={() => handleAmenityChange(amenity.label)}
                            />
                            <label htmlFor={amenity.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                {amenity.label}
                            </label>
                        </div>
                    ))}
                 </div>
            </div>
            <div className="col-span-1 md:col-span-4 flex justify-end">
                <Button variant="ghost" onClick={clearFilters}>Clear Filters</Button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVillas.map((villa) => (
            <VillaCard key={villa.id} villa={villa} />
          ))}
        </div>
        {filteredVillas.length === 0 && (
            <div className="text-center col-span-1 md:col-span-2 lg:col-span-3 py-16">
                <p className="text-muted-foreground">No villas match your current filters. Try adjusting your search.</p>
            </div>
        )}
      </div>
    </section>
  );
}
