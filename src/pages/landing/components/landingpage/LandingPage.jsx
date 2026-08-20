import React from 'react';
import Navbar from '../../components/Navbar';
import Hero from '../../components/Hero';
import TrustedBy from '../../components/TrustedBy';
import ProblemSolution from '../../components/ProblemSolution';
import CoreFeatures from '../../components/CoreFeatures';
import HowItWorks from '../../components/HowItWorks';
import Automation from '../../components/Automation';
import Analytics from '../../components/Analytics';
import Integrations from '../../components/Integrations';
import TeamCollaboration from '../../components/TeamCollaboration';
import Testimonials from '../../components/Testimonials';
import Pricing from '../../components/Pricing';
import FAQ from '../../components/FAQ';
import FinalCTA from '../../components/FinalCTA';
import Footer from '../../components/Footer';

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