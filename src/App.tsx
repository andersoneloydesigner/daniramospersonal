/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { Testimonial } from './components/Testimonial';
import { About } from './components/About';
import { LogoCloud } from './components/LogoCloud';
import { Process } from './components/Process';
import { Features } from './components/Features';
import { Pricing } from './components/Pricing';
import { Results } from './components/Results';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white selection:bg-primary selection:text-white">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Testimonial />
        <About />
        <LogoCloud />
        <Process />
        <Features />
        <Pricing onSelectPlan={setSelectedPlan} />
        <Results />
        <FAQ />
        <FinalCTA selectedPlan={selectedPlan} onSelectPlan={setSelectedPlan} />
      </main>
      <Footer />
    </div>
  );
}
