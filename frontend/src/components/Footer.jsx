import React from 'react';
import { 
  Linkedin, 
  ExternalLink, 
  BookOpen, 
  Mail,
  Heart,
  ArrowUp
} from 'lucide-react';
import { personalInfo } from '../data/mock';
import { Button } from './ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="max-w-6xl mx-auto">
          
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            
            {/* Brand & Bio */}
            <div className="md:col-span-2 space-y-4">
              <h3 className="text-2xl font-bold text-white mb-4">
                Nishant Vajpai
              </h3>
              <p className="text-gray-300 leading-relaxed max-w-md">
                UX/Product Designer passionate about creating user-centered solutions 
                that bridge design thinking, technology, and business strategy.
              </p>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span>Made with</span>
                <Heart className="text-red-400" size={14} fill="currentColor" />
                <span>using React & Modern Design</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Quick Links
              </h4>
              <nav className="space-y-2">
                <button 
                  onClick={() => scrollToSection('about')}
                  className="block text-gray-300 hover:text-blue-400 transition-colors text-left"
                >
                  About
                </button>
                <button 
                  onClick={() => scrollToSection('projects')}
                  className="block text-gray-300 hover:text-blue-400 transition-colors text-left"
                >
                  Projects
                </button>
                <button 
                  onClick={() => scrollToSection('skills')}
                  className="block text-gray-300 hover:text-blue-400 transition-colors text-left"
                >
                  Skills
                </button>
                <button 
                  onClick={() => scrollToSection('publications')}
                  className="block text-gray-300 hover:text-blue-400 transition-colors text-left"
                >
                  Research
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="block text-gray-300 hover:text-blue-400 transition-colors text-left"
                >
                  Contact
                </button>
              </nav>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">
                Connect
              </h4>
              <div className="space-y-3">
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-colors group"
                >
                  <Mail size={16} className="group-hover:scale-110 transition-transform" />
                  <span>Email</span>
                </a>
                <a 
                  href={`https://${personalInfo.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-blue-400 transition-colors group"
                >
                  <Linkedin size={16} className="group-hover:scale-110 transition-transform" />
                  <span>LinkedIn</span>
                  <ExternalLink size={12} />
                </a>
                <a 
                  href={`https://${personalInfo.behance}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-purple-400 transition-colors group"
                >
                  <ExternalLink size={16} className="group-hover:scale-110 transition-transform" />
                  <span>Behance</span>
                  <ExternalLink size={12} />
                </a>
                <a 
                  href={`https://orcid.org/${personalInfo.orcid}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 text-gray-300 hover:text-green-400 transition-colors group"
                >
                  <BookOpen size={16} className="group-hover:scale-110 transition-transform" />
                  <span>ORCID</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              
              {/* Copyright */}
              <div className="text-gray-400 text-sm text-center md:text-left">
                <p>© {currentYear} Nishant Vajpai. All rights reserved.</p>
                <p className="mt-1">
                  Currently pursuing M.S. at NYU Tandon School of Engineering
                </p>
              </div>

              {/* Back to Top */}
              <Button 
                onClick={scrollToTop}
                variant="outline"
                size="sm"
                className="border-gray-600 text-gray-300 hover:border-blue-400 hover:text-blue-400 hover:bg-blue-400/10"
              >
                <ArrowUp size={16} className="mr-2" />
                Back to Top
              </Button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 pt-8 border-t border-gray-700">
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-2">
                Open to new opportunities • Available for UX/Product Design roles
              </p>
              <div className="flex justify-center items-center space-x-4 text-xs text-gray-500">
                <span>🎓 NYU Class of 2026</span>
                <span>•</span>
                <span>📍 New York, NY</span>
                <span>•</span>
                <span>🔬 UX Research & Strategy</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;