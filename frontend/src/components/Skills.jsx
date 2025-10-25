import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Palette, 
  BarChart3, 
  Wrench, 
  Code,
  Lightbulb,
  Users
} from 'lucide-react';
import { skills } from '../data/mock';

const Skills = () => {
  const skillCategories = [
    {
      title: "AI & Intelligent Design",
      icon: Lightbulb,
      skills: skills.aiDesign,
      color: "blue",
      description: "Generative AI-powered UX design and intelligent automation"
    },
    {
      title: "AI Tools & Technologies", 
      icon: Code,
      skills: skills.aiTools,
      color: "purple",
      description: "AI-powered design tools and generative platforms"
    },
    {
      title: "UX Design & Research",
      icon: Palette, 
      skills: skills.design,
      color: "green",
      description: "User-centered design methodologies and product management"
    },
    {
      title: "Research & Analysis",
      icon: BarChart3,
      skills: skills.research,
      color: "cyan",
      description: "AI-assisted research and predictive user behavior analysis"
    },
    {
      title: "Design Tools & Platforms",
      icon: Wrench,
      skills: skills.tools,
      color: "orange",
      description: "Professional design tools and development platforms"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: {
        bg: "bg-blue-50",
        border: "border-blue-200",
        icon: "text-blue-600",
        badge: "bg-blue-100 text-blue-800 border-blue-200"
      },
      purple: {
        bg: "bg-purple-50", 
        border: "border-purple-200",
        icon: "text-purple-600",
        badge: "bg-purple-100 text-purple-800 border-purple-200"
      },
      green: {
        bg: "bg-green-50",
        border: "border-green-200", 
        icon: "text-green-600",
        badge: "bg-green-100 text-green-800 border-green-200"
      },
      orange: {
        bg: "bg-orange-50",
        border: "border-orange-200",
        icon: "text-orange-600", 
        badge: "bg-orange-100 text-orange-800 border-orange-200"
      }
    };
    return colorMap[color];
  };

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Skills & Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive toolkit built through years of hands-on experience in 
              UX design, product strategy, and cross-functional collaboration
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {skillCategories.map((category, index) => {
              const colors = getColorClasses(category.color);
              const IconComponent = category.icon;
              
              return (
                <Card key={index} className={`${colors.bg} ${colors.border} border-2 hover:shadow-lg transition-all duration-300`}>
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`p-2 rounded-lg ${colors.bg}`}>
                        <IconComponent className={colors.icon} size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {category.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex}
                          className={`${colors.badge} hover:scale-105 transition-transform cursor-default`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Experience Highlights */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-white" size={28} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">250K+</h4>
                <p className="text-gray-600 font-medium">Users Impacted</p>
                <p className="text-sm text-gray-500 mt-2">
                  Healthcare systems, white-label platforms, agriculture, and enterprise solutions
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="text-white" size={28} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">3</h4>
                <p className="text-gray-600 font-medium">Research Publications</p>
                <p className="text-sm text-gray-500 mt-2">
                  AI, Marketing & Consumer Behavior
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BarChart3 className="text-white" size={28} />
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">65%</h4>
                <p className="text-gray-600 font-medium">Avg. Conversion Improvement</p>
                <p className="text-sm text-gray-500 mt-2">
                  E-commerce and service platforms
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Process & Methodology */}
          <Card className="bg-gradient-to-r from-gray-50 to-blue-50 border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Design Process & Methodology
              </h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                    1
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Research</h4>
                  <p className="text-sm text-gray-600">User interviews, analytics analysis, competitive research</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                    2
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Design</h4>
                  <p className="text-sm text-gray-600">Wireframing, prototyping, design systems</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                    3
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Test</h4>
                  <p className="text-sm text-gray-600">Usability testing, A/B testing, user feedback</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                    4
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">Iterate</h4>
                  <p className="text-sm text-gray-600">Refinement, optimization, continuous improvement</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;