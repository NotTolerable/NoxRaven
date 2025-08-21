import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoblack from '@/images/logoblack.png';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/">
              <img 
                src={logoblack}  
                alt="Nox Raven Logo"
                className="h-8 w-auto mr-2 cursor-pointer"
              />
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <Link href="/">
                <span className="text-gray-700 hover:text-primary transition-colors font-medium cursor-pointer">
                  Home
                </span>
              </Link>
              <button 
                onClick={() => scrollToSection("about")}
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection("services")}
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                Services
              </button>
              <Link href="/blog">
                <span className="text-gray-700 hover:text-primary transition-colors font-medium cursor-pointer">
                  Blog
                </span>
              </Link>
              <button 
                onClick={() => scrollToSection("contact")}
                className="text-gray-700 hover:text-primary transition-colors font-medium"
              >
                Contact
              </button>
              <Link href="/admin">
                <Button className="bg-primary text-white hover:bg-primary/90 transition-colors font-medium">
                  Admin
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-nox-blue"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-2 space-y-2">
            <Link href="/">
              <div className="block py-2 text-gray-700 hover:text-nox-blue cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                Home
              </div>
            </Link>
            <button 
              onClick={() => scrollToSection("about")}
              className="block w-full text-left py-2 text-gray-700 hover:text-nox-blue"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection("services")}
              className="block w-full text-left py-2 text-gray-700 hover:text-nox-blue"
            >
              Services
            </button>
            <Link href="/blog">
              <div className="block py-2 text-gray-700 hover:text-nox-blue cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                Blog
              </div>
            </Link>
            <button 
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left py-2 text-gray-700 hover:text-nox-blue"
            >
              Contact
            </button>
            <Link href="/admin">
              <div className="block py-2 text-nox-blue font-medium cursor-pointer" onClick={() => setIsMenuOpen(false)}>
                Admin
              </div>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
