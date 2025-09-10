import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <a href="#" className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 text-primary"
          >
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <polyline points="9 22 9 12 15 12 15 22" />
          </svg>
          <span className="font-headline text-xl font-bold text-foreground">
            Villa Harmony
          </span>
        </a>
        <nav className="flex items-center gap-4">
          <Button asChild variant="ghost" className="hidden md:flex">
            <a href="#villas">Villas</a>
          </Button>
          <Button asChild variant="ghost" className="hidden md:flex">
            <a href="#about">About</a>
          </Button>
          <Button asChild>
            <a href="#contact">Contact Us</a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
