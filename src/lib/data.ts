import { PlaceHolderImages } from './placeholder-images';

export interface Villa {
  id: string;
  name: string;
  location: string;
  pricePerNight: number;
  bedrooms: number;
  bathrooms: number;
  amenities: ('Pool' | 'WiFi' | 'Air Conditioning' | 'Parking' | 'Kitchen')[];
  description: string;
  imageUrl: string;
  imageHint: string;
}

export interface Testimonial {
  name: string;
  location: string;
  comment: string;
}

const getImage = (id: string) => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  return {
    url: image?.imageUrl || 'https://picsum.photos/seed/placeholder/800/600',
    hint: image?.imageHint || 'placeholder',
  };
};

export const villas: Villa[] = [
  {
    id: 'VILLA001',
    name: 'Azure Dream Villa',
    location: 'Santorini, Greece',
    pricePerNight: 450,
    bedrooms: 3,
    bathrooms: 3,
    amenities: ['Pool', 'WiFi', 'Air Conditioning', 'Kitchen'],
    description: 'Breathtaking ocean views and a private infinity pool await you at this stunning cliffside villa.',
    imageUrl: getImage('villa-1').url,
    imageHint: getImage('villa-1').hint,
  },
  {
    id: 'VILLA002',
    name: 'The Bali Retreat',
    location: 'Ubud, Bali',
    pricePerNight: 320,
    bedrooms: 2,
    bathrooms: 2,
    amenities: ['Pool', 'WiFi', 'Kitchen', 'Parking'],
    description: 'Experience tranquility in this secluded villa surrounded by lush rice paddies and tropical jungle.',
    imageUrl: getImage('villa-3').url,
    imageHint: getImage('villa-3').hint,
  },
  {
    id: 'VILLA003',
    name: 'Tuscan Sunstone Manor',
    location: 'Tuscany, Italy',
    pricePerNight: 550,
    bedrooms: 5,
    bathrooms: 4,
    amenities: ['Pool', 'WiFi', 'Air Conditioning', 'Kitchen', 'Parking'],
    description: 'A magnificent rustic manor in the heart of the Italian countryside, perfect for large groups.',
    imageUrl: getImage('villa-4').url,
    imageHint: getImage('villa-4').hint,
  },
  {
    id: 'VILLA004',
    name: 'Malibu Beachfront Escape',
    location: 'Malibu, USA',
    pricePerNight: 750,
    bedrooms: 4,
    bathrooms: 5,
    amenities: ['WiFi', 'Air Conditioning', 'Kitchen', 'Parking'],
    description: 'Direct beach access and panoramic ocean views from every room in this modern architectural marvel.',
    imageUrl: getImage('villa-2').url,
    imageHint: getImage('villa-2').hint,
  },
  {
    id: 'VILLA005',
    name: 'Kyoto Garden House',
    location: 'Kyoto, Japan',
    pricePerNight: 280,
    bedrooms: 2,
    bathrooms: 1,
    amenities: ['WiFi', 'Air Conditioning', 'Kitchen'],
    description: 'A traditional Japanese house with a serene private garden, offering a peaceful and authentic experience.',
    imageUrl: getImage('villa-5').url,
    imageHint: getImage('villa-5').hint,
  },
  {
    id: 'VILLA006',
    name: 'Caribbean Jewel',
    location: 'St. Barts, Caribbean',
    pricePerNight: 620,
    bedrooms: 3,
    bathrooms: 4,
    amenities: ['Pool', 'WiFi', 'Air Conditioning', 'Kitchen', 'Parking'],
    description: 'Luxury and comfort with a private path to one of the most beautiful beaches in the world.',
    imageUrl: getImage('villa-6').url,
    imageHint: getImage('villa-6').hint,
  },
];

export const testimonials: Testimonial[] = [
  {
    name: 'The Chen Family',
    location: 'Singapore',
    comment: "Villa Harmony found us the perfect Bali retreat. The AI recommendation was spot on! It was the most relaxing vacation we've ever had.",
  },
  {
    name: 'Marco Bianchi',
    location: 'Milan, Italy',
    comment: "Our stay in the Tuscan Sunstone Manor was a dream come true. The villa was magnificent, and the booking process was seamless. Grazie!",
  },
  {
    name: 'Emily & David',
    location: 'New York, USA',
    comment: "The Malibu villa was everything we hoped for and more. Waking up to the sound of waves was incredible. Highly recommend Villa Harmony.",
  },
  {
    name: 'Sophie Dubois',
    location: 'Paris, France',
    comment: 'A truly five-star experience from start to finish. The team was incredibly helpful, and the villa in Santorini was pure paradise.',
  },
];

export const amenities = [
  { id: 'pool', label: 'Pool' },
  { id: 'wifi', label: 'WiFi' },
  { id: 'ac', label: 'Air Conditioning' },
  { id: 'parking', label: 'Parking' },
  { id: 'kitchen', label: 'Kitchen' },
];
