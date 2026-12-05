import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Services from "@/components/Services";
import Tools from "@/components/Tools";
import AutomationWorkflow from "@/components/AutomationWorkflow";
import Projects from "@/components/Projects";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import RoiCalculator from "@/components/RoiCalculator";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import { SHOW_TESTIMONIALS } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <About />
      <Skills />
      <Experience />
      <Services />
      <Tools />
      <AutomationWorkflow />
      <Projects />
      <WhyUs />
      <Process />
      <RoiCalculator />
      {SHOW_TESTIMONIALS && <Testimonials />}
      <Contact />
    </>
  );
}
