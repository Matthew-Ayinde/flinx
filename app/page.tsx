import { About } from "./components/about";
import { Faq } from "./components/faq";
import { Footer } from "./components/footer";
import { GradualBlur } from "./components/gradual-blur";
import { Hero } from "./components/hero";
import { Navbar } from "./components/navbar";
import { Pricing } from "./components/pricing";
import { Services } from "./components/services";
import { SocialProof } from "./components/social-proof";
import { Work } from "./components/work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Work />
        <Services />
        <About />
        <SocialProof />
        <Pricing />
        <Faq />
      </main>
      <Footer />
      <GradualBlur
        target="page"
        position="bottom"
        height="7rem"
        strength={2}
        divCount={5}
        curve="bezier"
        exponential
        opacity={1}
      />
    </>
  );
}
