import { Button } from "@/components/ui/button";
import Starfield from "@/components/starfield";
import logo from '@/images/logo.png';
import iconwhite from '@/images/iconwhite.png';

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToServices = () => {
    const element = document.getElementById("services");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <Starfield />

      <div className="relative z-10 text-center px-4 sm:px-4 lg:px-8 max-w-4xl mx-auto">
        <img 
          src={iconwhite} 
          alt="Professional digital marketing team collaborating" 
          className="animate-float w-64 mt-32 mb-12 mx-auto"
        />
        <img 
          src={logo} 
          alt="Professional digital marketing team collaborating" 
          className="mt-6 mb-6 mx-auto"
        />
        {/*      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 animate-float">
          Welcome to{" "}
          <span className="text-blue-300">Nox Raven</span>
        </h1> */}
        <p className="text-xl sm:text-2xl text-gray-200 mb-8 leading-relaxed">
          Accelerate your business growth through expert website development and local SEO strategies that deliver measurable results.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            onClick={scrollToContact}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105 shadow-xl"
          >
            Get a Free Consultation
          </Button>
          <Button 
            onClick={scrollToServices}
            variant="outline"
            size="lg"
            className="border-2 border-white text-primary hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105"
          >
            View Our Services
          </Button>
        </div>
      </div>
    </section>
  );
}