import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function MapAndAbout() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');
  const mapImage = PlaceHolderImages.find(img => img.id === 'map');

  return (
    <section id="about" className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">
              About Villa Harmony
            </h2>
            <p className="text-muted-foreground mb-4">
              At Villa Harmony, we believe that travel is not just about seeing new places, but about experiencing them. It's about creating memories that last a lifetime in a space that feels like home, only better. Founded by a team of passionate travelers, our mission is to provide a curated selection of the world's most beautiful villas, each one chosen for its unique character, exceptional quality, and harmonious setting.
            </p>
            <p className="text-muted-foreground">
              We combine cutting-edge technology with a personal touch to ensure your booking experience is as seamless and relaxing as your stay. Let us help you find your perfect harmony.
            </p>
             {aboutImage && (
                <div className="mt-8 rounded-lg overflow-hidden shadow-lg">
                    <Image
                    src={aboutImage.imageUrl}
                    alt="The Villa Harmony Team"
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover"
                    data-ai-hint={aboutImage.imageHint}
                    />
                </div>
            )}
          </div>
          <div className="order-1 md:order-2">
            <h3 className="font-headline text-2xl font-bold mb-4 text-center">
              Explore Our Locations
            </h3>
            <div className="rounded-lg overflow-hidden shadow-lg aspect-video relative">
              {mapImage ? (
                <Image
                  src={mapImage.imageUrl}
                  alt="Map of villa locations"
                  fill
                  className="object-cover"
                  data-ai-hint={mapImage.imageHint}
                />
              ) : (
                <div className="bg-muted w-full h-full flex items-center justify-center">
                  <p>Map Placeholder</p>
                </div>
              )}
               <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <p className="text-white text-lg bg-black/50 px-4 py-2 rounded-md">Interactive Map Coming Soon</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
