import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  X, 
  Calendar, 
  Users, 
  Trophy, 
  Target,
  Lightbulb,
  CheckCircle,
  ExternalLink,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

const ProjectModal = ({ project, isOpen, onClose }) => {
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  if (!isOpen || !project) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === project.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in-up">
      <div className="relative w-full max-w-7xl max-h-[95vh] mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden animate-scale-in">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-300 hover:scale-110"
        >
          <X size={24} className="text-gray-600" />
        </button>

        {/* Modal Content */}
        <div className="overflow-y-auto max-h-[95vh]">
          
          {/* Header Section */}
          <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 text-white p-8">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-4">
                <Badge className="bg-white/20 text-white border-white/30">
                  {project.role}
                </Badge>
                <Badge className="bg-white/20 text-white border-white/30">
                  {project.year}
                </Badge>
                {project.featured && (
                  <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                    Featured Project
                  </Badge>
                )}
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-2 animate-fade-in-left">
                {project.title}
              </h1>
              <p className="text-xl text-white/90 mb-6 animate-fade-in-right animation-delay-200">
                {project.subtitle}
              </p>
              
              {/* Project Meta */}
              <div className="grid md:grid-cols-2 gap-6 animate-fade-in-up animation-delay-300">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Calendar size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Project Duration</p>
                    <p className="font-semibold">{project.duration}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Users size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-white/70">Team Size</p>
                    <p className="font-semibold">{project.team}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8">
            
            {/* Image Gallery */}
            {project.images && project.images.length > 0 && (
              <div className="mb-12 animate-fade-in-up">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold text-sm">📱</span>
                  </div>
                  Design Showcase
                </h2>
                
                <div className="relative">
                  {/* Main Image */}
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-gradient-to-br from-gray-50 to-gray-100 p-4">
                    <img
                      src={project.images[currentImageIndex]}
                      alt={`${project.title} design ${currentImageIndex + 1}`}
                      className="w-full h-auto max-h-[500px] object-contain mx-auto rounded-xl shadow-lg hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Image Navigation */}
                    {project.images.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-300 hover:scale-110"
                        >
                          <ArrowLeft size={20} className="text-gray-700" />
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-white transition-all duration-300 hover:scale-110"
                        >
                          <ArrowRight size={20} className="text-gray-700" />
                        </button>
                      </>
                    )}
                    
                    {/* Image Indicators */}
                    {project.images.length > 1 && (
                      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        {project.images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${
                              index === currentImageIndex
                                ? 'bg-white shadow-lg scale-125'
                                : 'bg-white/60 hover:bg-white/80'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Thumbnails */}
                  {project.images.length > 1 && (
                    <div className="flex space-x-4 mt-4 overflow-x-auto pb-2">
                      {project.images.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentImageIndex(index)}
                          className={`flex-shrink-0 relative overflow-hidden rounded-lg transition-all duration-300 ${
                            index === currentImageIndex
                              ? 'ring-4 ring-blue-500 scale-105'
                              : 'hover:scale-105 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-20 h-20 object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Project Details Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              
              {/* Challenge Section */}
              <Card className="border-l-4 border-l-red-500 hover-lift animate-fade-in-left">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Target className="text-red-500 mr-3" size={24} />
                    {project.aiEnhanced ? 'Problem & Context' : 'Challenge'}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {project.challenge}
                  </p>
                  {project.problemContext && (
                    <div className="mt-4 p-4 bg-red-50 border-l-4 border-red-200 rounded-r-lg">
                      <p className="text-gray-700 text-sm italic">
                        {project.problemContext}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Impact Section */}
              <Card className="border-l-4 border-l-green-500 hover-lift animate-fade-in-right animation-delay-200">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Trophy className="text-green-500 mr-3" size={24} />
                    Outcome & Impact
                  </h3>
                  <div className="space-y-3">
                    {project.impact.metrics.map((metric, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="text-green-500 flex-shrink-0 mt-0.5" size={16} />
                        <span className="text-gray-600 text-sm">{metric}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* AI-Specific Sections for AI-Enhanced Projects */}
            {project.aiEnhanced && (
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                
                {/* User Research & Insights */}
                {project.userResearch && (
                  <Card className="border-l-4 border-l-blue-500 hover-lift">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <Users className="text-blue-500 mr-3" size={24} />
                        User Research & Insights
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {project.userResearch}
                      </p>
                    </CardContent>
                  </Card>
                )}

                {/* AI Solution Concept */}
                {project.aiSolution && (
                  <Card className="border-l-4 border-l-purple-500 hover-lift">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                        <Lightbulb className="text-purple-500 mr-3" size={24} />
                        AI Solution Concept
                      </h3>
                      <p className="text-gray-600 leading-relaxed text-sm">
                        {project.aiSolution}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            )}

            {/* Design & Prototype Section for AI projects */}
            {project.aiEnhanced && project.designPrototype && (
              <Card className="mb-8 bg-gradient-to-r from-purple-50 to-blue-50 border-0 hover-lift">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <Lightbulb className="text-purple-500 mr-3" size={24} />
                    Design & Prototype
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {project.designPrototype}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Process Section */}
            <Card className="mb-8 bg-gradient-to-r from-blue-50 to-cyan-50 border-0 hover-lift animate-fade-in-up">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Lightbulb className="text-blue-500 mr-3" size={28} />
                  Design Process
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {project.process.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4 animate-fade-in-up" style={{animationDelay: `${index * 0.1}s`}}>
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {index + 1}
                      </div>
                      <p className="text-gray-600 leading-relaxed">{step}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Reflection & Next Steps for AI projects */}
            {project.aiEnhanced && project.reflection && (
              <Card className="mb-8 bg-gradient-to-r from-gray-50 to-blue-50 border border-gray-200 hover-lift">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                    <CheckCircle className="text-blue-500 mr-3" size={24} />
                    Reflection & Next Steps
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {project.reflection}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Tags Section */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">
                {project.aiEnhanced ? 'AI Technologies & Skills' : 'Technologies & Skills'}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className={`${project.aiEnhanced ? 'bg-purple-50 hover:bg-purple-100 border-purple-200 text-purple-700' : 'bg-white hover:bg-blue-50 border-blue-200 text-blue-700'} animate-scale-in`}
                    style={{animationDelay: `${index * 0.05}s`}}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8 border-t border-gray-200">
              <Button 
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-3 hover-lift"
                onClick={() => window.open(`mailto:nv2421@nyu.edu?subject=Discussion about ${project.title}`, '_blank')}
              >
                <ExternalLink size={16} className="mr-2" />
                Discuss This Project
              </Button>
              <Button 
                variant="outline"
                className="border-2 border-blue-200 hover:border-blue-500 hover:text-blue-600 px-8 py-3 hover-lift"
                onClick={onClose}
              >
                Close Case Study
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;