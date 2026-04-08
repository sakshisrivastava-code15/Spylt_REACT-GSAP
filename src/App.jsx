
import Navbar from './components/Navbar'
import HeroSection from './sections/HeroSection'
import gsap from 'gsap'
import { ScrollTrigger, } from "gsap/ScrollTrigger";
import MessageSection from './sections/MessageSection';
import FlavorSection from './sections/FlavorSection';
import { ScrollSmoother } from 'gsap/all';

import { useGSAP } from '@gsap/react';
import NutritionSection from './sections/NutritionSection';
import BenefitsSection from './sections/BenefitsSection';
import TestimonialSection from './sections/TestimonialSection';
import FooterSection from './sections/FooterSection';



gsap.registerPlugin(ScrollTrigger, ScrollSmoother)
const App = () => {

  useGSAP(() => {
    ScrollSmoother.create({
      smooth: 3,
      effects: true,
    })
  })

  return (
    <main>
      <Navbar />

      <div id='smooth-wrapper'>
        <div id="smooth-content">
          <HeroSection />
          <MessageSection />
          <FlavorSection />
          <NutritionSection />

          <div>
            <BenefitsSection />
            <TestimonialSection />
          </div>

          <FooterSection />

        </div>
      </div>

    </main>
  )
}

export default App
