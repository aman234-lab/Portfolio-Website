import { Hero } from "@/features/hero/Hero";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      {/* Navbar would go here */}
      <Hero />
      {/* Other sections like Portfolio, Experience, Blog, Footer will go below */}
    </main>
  );
}
