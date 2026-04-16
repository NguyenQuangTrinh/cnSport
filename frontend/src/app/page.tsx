import { Header } from '../components/layout/Header';
import { Hero } from '../components/home/Hero';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { LabSection } from '../components/home/LabSection';
import { ProductGrid } from '../components/home/ProductGrid';
import { ExpertGuides } from '../components/home/ExpertGuides';
import { Footer } from '../components/layout/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col">
        <Hero />
        <CategoryGrid />
        <LabSection />
        <ProductGrid />
        <ExpertGuides />
      </main>
      <Footer />
    </>
  );
}
