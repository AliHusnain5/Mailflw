import React from 'react';
import Navbar from './pages/landing/components/Navbar';
import Hero from './pages/landing/components/Hero';
import TrustedBy from './pages/landing/components/TrustedBy';
import ProblemSolution from './pages/landing/components/ProblemSolution';
import CoreFeatures from './pages/landing/components/CoreFeatures';
import HowItWorks from './pages/landing/components/HowItWorks';
import Automation from './pages/landing/components/Automation';
import Analytics from './pages/landing/components/Analytics';
import Integrations from './pages/landing/components/Integrations';
import TeamCollaboration from './pages/landing/components/TeamCollaboration';
import Testimonials from './pages/landing/components/Testimonials';
import Pricing from './pages/landing/components/Pricing';
import FAQ from './pages/landing/components/FAQ';
import FinalCTA from './pages/landing/components/FinalCTA';
import Footer from './pages/landing/components/Footer';

export default function App() {
  return (
    <div className="antialiased text-gray-800 scroll-smooth">
      <Navbar />
      <Hero />
      <TrustedBy />
      <ProblemSolution />
      <CoreFeatures />
      <HowItWorks />
      <Automation />
      <Analytics />
      <Integrations />
      <TeamCollaboration />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}