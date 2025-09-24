import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowDown, Linkedin, ExternalLink, BookOpen } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Hero = () => {
  const scrollToProjects = () => {
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Modern Background with Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-purple-400/15 to-pink-400/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-indigo-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* Personal Brand Logo */}
          <div className="flex justify-center mb-8 animate-scale-in">
            <div className="relative">
              <div className="h-24 w-24 bg-gradient-to-br from-blue-600 via-indigo-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-500 rotate-3 hover:rotate-0 animate-pulse hover:animate-none">
                <span className="text-white font-bold text-3xl tracking-wider animate-bounce-slow">NV</span>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-full blur-xl animate-pulse"></div>
            </div>
          </div>

          {/* Status Badge */}
          <Badge variant="outline" className="mb-6 text-sm font-medium bg-gray-800/90 backdrop-blur-md border-blue-400/50 shadow-lg animate-fade-in-up hover-glow transition-all duration-300 text-blue-300">
            🎓 Currently pursuing M.S. at NYU Tandon • Available for opportunities
          </Badge>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-sm animate-fade-in-left">
              UX Strategy &
            </span>
            <br />
            <span className="text-white relative animate-fade-in-right animation-delay-300">
              Product Design Leader
              <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full transform scale-x-0 animate-pulse transition-transform duration-500"></div>
            </span>
          </h1>

          {/* Hero Statement */}
          <div className="mb-8">
            <div className="relative mb-6">
              <p className="text-2xl md:text-3xl font-semibold text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text italic relative z-10">
                "Designing with strategy, building with empathy."
              </p>
              <div className="absolute inset-0 text-2xl md:text-3xl font-semibold text-blue-400/10 italic blur-sm">
                "Designing with strategy, building with empathy."
              </div>
            </div>
            <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              <span className="font-bold text-blue-400">M.S. in Management of Technology @ NYU</span> | Proven track record of 
              <span className="font-semibold text-white bg-gradient-to-r from-blue-600/20 to-cyan-600/20 px-2 py-1 rounded-lg border border-blue-500/30"> improving user experiences</span> and 
              driving higher adoption rates across healthcare and enterprise platforms.
            </p>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap justify-center items-center gap-8 mb-10">
            <div className="text-center animate-fade-in-up animation-delay-400 hover-lift">
              <div className="text-3xl font-bold text-blue-400 animate-pulse">{personalInfo.yearsExperience}</div>
              <div className="text-sm font-medium text-gray-400">Years Experience</div>
            </div>
            <div className="w-px h-12 bg-gray-600 hidden sm:block"></div>
            <div className="text-center animate-fade-in-up animation-delay-500 hover-lift">
              <div className="text-3xl font-bold text-purple-400 animate-pulse">{personalInfo.projectsCompleted}</div>
              <div className="text-sm font-medium text-gray-400">Projects Completed</div>
            </div>
            <div className="w-px h-12 bg-gray-600 hidden sm:block"></div>
            <div className="text-center animate-fade-in-up animation-delay-600 hover-lift">
              <div className="text-3xl font-bold text-cyan-400 animate-pulse">{personalInfo.clientsSatisfied}</div>
              <div className="text-sm font-medium text-gray-400">Clients Satisfied</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              onClick={scrollToProjects}
              size="lg" 
              className="group bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-700 hover:via-indigo-700 hover:to-cyan-700 text-white font-semibold px-8 py-3 text-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in-up animation-delay-700 hover-glow"
            >
              View My Work
              <ArrowDown className="ml-2 group-hover:animate-bounce transition-transform duration-300" size={20} />
            </Button>
            <Button 
              onClick={scrollToContact}
              variant="outline" 
              size="lg"
              className="border-2 border-blue-400/50 bg-gray-800/80 backdrop-blur-md hover:border-blue-400 hover:text-blue-400 hover:bg-gray-700 text-gray-300 font-semibold px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 animate-fade-in-up animation-delay-800 hover-lift"
            >
              Let's Collaborate
            </Button>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a 
              href={`https://${personalInfo.linkedin}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors"
            >
              <Linkedin size={16} />
              <span>LinkedIn</span>
              <ExternalLink size={12} />
            </a>
            <a 
              href={`https://${personalInfo.behance}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 hover:text-purple-600 transition-colors"
            >
              <ExternalLink size={16} />
              <span>Behance</span>
              <ExternalLink size={12} />
            </a>
            <a 
              href={`https://orcid.org/${personalInfo.orcid}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 hover:text-green-600 transition-colors"
            >
              <BookOpen size={16} />
              <span>ORCID</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;