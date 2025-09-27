import React , {lazy , Suspense} from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import { Loader } from 'lucide-react';
import { Spinner } from '@/components/ui/shadcn-io/spinner';

const PortfolioSection = lazy(()=> import("@/components/PortfolioSection"))

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      {/* <HeroSection /> */}
      <Suspense fallback={<Spinner/>} >
      <PortfolioSection />
      </Suspense>
    </div>
  );
};

export default Index;