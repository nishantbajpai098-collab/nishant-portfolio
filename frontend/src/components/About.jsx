import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap, MapPin, Mail, Award } from 'lucide-react';
import { personalInfo, achievements, workExperience, education, researchInterests } from '../data/mock';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white via-gray-50 to-blue-50 relative overflow-hidden">
      {/* Background Design Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-100/50 to-transparent"></div>
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-gradient-to-r from-cyan-200/30 to-blue-200/30 rounded-full blur-3xl"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 animate-fade-in-left">
              About Me
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto animate-fade-in-right animation-delay-200">
              Accomplished UX Strategy & Product Design Leader with proven track record of improving user experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            
            {/* Bio Section */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  My Journey
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  {personalInfo.bio}
                </p>
                <p className="text-gray-600 text-lg leading-relaxed">
                  My experience spans <span className="font-semibold text-blue-600">
                  U.S. healthcare clients (WellView, Davita, HealthDyne)</span>, where I've 
                  improved sprint delivery efficiency by 30% and achieved 95% client satisfaction 
                  through user-centered design approaches and stakeholder collaboration.
                </p>
              </div>

              {/* Personal Info Cards */}
              <div className="space-y-4">
                <Card className="border-l-4 border-l-blue-500 animate-fade-in-left animation-delay-300 hover-lift">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <GraduationCap className="text-blue-500 animate-bounce-slow" size={20} />
                      <div>
                        <div className="font-semibold text-gray-900">Education</div>
                        <div className="text-gray-600">{personalInfo.education}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500 animate-fade-in-left animation-delay-400 hover-lift">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="text-purple-500 animate-pulse" size={20} />
                      <div>
                        <div className="font-semibold text-gray-900">Location</div>
                        <div className="text-gray-600">{personalInfo.location}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500 animate-fade-in-left animation-delay-500 hover-lift">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="text-green-500 animate-float" size={20} />
                      <div>
                        <div className="font-semibold text-gray-900">Contact</div>
                        <div className="text-gray-600">{personalInfo.email}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Right Column - Certifications & Achievements */}
            <div className="space-y-8">
              
              {/* NYU MOT Program Highlight */}
              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-100 animate-fade-in-right animation-delay-300 hover-lift hover-glow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <GraduationCap className="text-blue-600 mr-2 animate-bounce-slow" size={20} />
                    NYU Management of Technology
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3 animate-fade-in-up animation-delay-400">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-700">Product Management & Digital Innovation focus</p>
                    </div>
                    <div className="flex items-start space-x-3 animate-fade-in-up animation-delay-500">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-700">UX Strategy & Agile Leadership methodologies</p>
                    </div>
                    <div className="flex items-start space-x-3 animate-fade-in-up animation-delay-600">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-700">Data Analytics & Emerging Technologies</p>
                    </div>
                    <div className="flex items-start space-x-3 animate-fade-in-up animation-delay-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-700">Bridging technology innovation with business strategy</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Professional Experience Highlight */}
              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-100 animate-fade-in-right animation-delay-400 hover-lift hover-glow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                    <Award className="text-blue-600 mr-2" size={20} />
                    Professional Impact
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3 animate-fade-in-up animation-delay-500">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-900 font-medium">Improved sprint delivery efficiency by 30% across healthcare projects</p>
                    </div>
                    <div className="flex items-start space-x-3 animate-fade-in-up animation-delay-600">
                      <div className="w-2 h-2 bg-green-500 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-900 font-medium">Achieved 95% client satisfaction through user-centered design approaches</p>
                    </div>
                    <div className="flex items-start space-x-3 animate-fade-in-up animation-delay-700">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-900 font-medium">Published research in Journal of Applied Research in Higher Education</p>
                    </div>
                    <div className="flex items-start space-x-3 animate-fade-in-up animation-delay-800">
                      <div className="w-2 h-2 bg-cyan-500 rounded-full mt-2 animate-pulse"></div>
                      <p className="text-gray-900 font-medium">Supporting 100+ students as Graduate Course Assistant at NYU</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Research Interests */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Research Interests
                </h3>
                <div className="flex flex-wrap gap-2">
                  {researchInterests.map((interest, index) => (
                    <Badge 
                      key={index} 
                      variant="outline" 
                      className="px-3 py-1 text-sm border-purple-300 text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors"
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Work Authorization */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  Work Authorization
                </h3>
                <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg">
                  <p className="text-gray-800 font-medium">
                    🟢 Eligible for CPT / OPT (STEM) - Ready to work in the US
                  </p>
                </div>
              </div>

              {/* Design Philosophy */}
              <Card className="border-2 border-dashed border-gray-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Design Philosophy
                  </h3>
                  <blockquote className="text-gray-600 italic text-lg leading-relaxed">
                    "Great design is not just about how it looks, but how it works. 
                    I believe in creating solutions that are not only visually appealing 
                    but also intuitive, accessible, and genuinely solve user problems."
                  </blockquote>
                  <div className="mt-4 text-right">
                    <cite className="text-sm font-medium text-gray-500">
                      — Nishant Vajpai
                    </cite>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;