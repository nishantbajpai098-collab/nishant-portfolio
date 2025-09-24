import React, { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, Download, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const downloadResume = () => {
    // Direct download of updated resume PDF
    const resumeUrl = 'https://customer-assets.emergentagent.com/job_design-portfolio-169/artifacts/7msoy2f7_Nishant-New%20resume%20.pdf';
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'Nishant_Vajpai_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 z-50 animate-slide-in-top">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Personal Brand Logo */}
          <div className="flex items-center space-x-3 animate-fade-in-left">
            <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 hover:rotate-3 animate-float">
              <span className="text-white font-bold text-lg">NV</span>
            </div>
            <div className="font-bold text-2xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Nishant Vajpai
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('about')}
              className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium transform hover:scale-105 animate-fade-in-up animation-delay-100"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('projects')}
              className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium transform hover:scale-105 animate-fade-in-up animation-delay-200"
            >
              Projects
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium transform hover:scale-105 animate-fade-in-up animation-delay-300"
            >
              Skills
            </button>
            <button 
              onClick={() => scrollToSection('publications')}
              className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium transform hover:scale-105 animate-fade-in-up animation-delay-400"
            >
              Research
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-300 hover:text-blue-400 transition-all duration-300 font-medium transform hover:scale-105 animate-fade-in-up animation-delay-500"
            >
              Contact
            </button>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4 animate-fade-in-right">
            <Button 
              variant="outline" 
              onClick={downloadResume}
              className="flex items-center space-x-2 hover:bg-gray-800 hover:border-blue-400 border-gray-600 text-gray-300 hover:text-white transition-all duration-300 transform hover:scale-105 hover-glow"
            >
              <Download size={16} className="animate-bounce-slow" />
              <span>Resume</span>
            </Button>
            <Button 
              onClick={() => scrollToSection('contact')}
              className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 hover-lift text-white"
            >
              <Mail size={16} />
              <span>Let's Talk</span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-gray-100">
            <nav className="flex flex-col space-y-4">
              <button 
                onClick={() => scrollToSection('about')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('projects')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2"
              >
                Projects
              </button>
              <button 
                onClick={() => scrollToSection('skills')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2"
              >
                Skills
              </button>
              <button 
                onClick={() => scrollToSection('publications')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2"
              >
                Research
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-left text-gray-700 hover:text-blue-600 transition-colors font-medium py-2"
              >
                Contact
              </button>
              
              <div className="flex flex-col space-y-3 pt-4 border-t border-gray-100">
                <Button 
                  variant="outline" 
                  onClick={downloadResume}
                  className="flex items-center justify-center space-x-2 hover:bg-blue-50 hover:border-blue-300"
                >
                  <Download size={16} />
                  <span>Download Resume</span>
                </Button>
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700"
                >
                  <Mail size={16} />
                  <span>Let's Talk</span>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;