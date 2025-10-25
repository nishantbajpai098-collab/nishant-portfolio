import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  ExternalLink, 
  Users, 
  Calendar, 
  Trophy, 
  ArrowRight,
  Filter,
  ChevronDown,
  Eye
} from 'lucide-react';
import { caseStudies } from '../data/mock';
import ProjectModal from './ProjectModal';

const Projects = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);

  // Get unique tags for filtering
  const allTags = [...new Set(caseStudies.flatMap(study => study.tags))];
  const filters = ['all', ...allTags];

  const filteredStudies = selectedFilter === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.tags.includes(selectedFilter));

  // Show only featured projects initially, or all when toggled
  const displayedStudies = showAllProjects 
    ? filteredStudies 
    : filteredStudies.filter(study => study.featured || study.id <= 3);

  const viewCaseStudy = (id) => {
    const project = caseStudies.find(study => study.id === id);
    if (project) {
      setSelectedProject(project);
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  const toggleAllProjects = () => {
    setShowAllProjects(!showAllProjects);
  };

  return (
    <section id="projects" className="py-20 bg-white relative overflow-hidden">
      {/* Modern Background Pattern */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
        <div className="absolute top-10 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
        <div className="absolute top-20 right-1/4 w-3 h-3 bg-cyan-400 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/3 w-1 h-1 bg-indigo-400 rounded-full animate-pulse delay-2000"></div>
      </div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Featured Case Studies
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive design solutions spanning healthcare ecosystems, white-label platforms, 
              communication systems, agricultural technology, e-commerce, and enterprise applications
            </p>
          </div>

          {/* Filter Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Filter by Category
              </h3>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden"
              >
                <Filter size={16} className="mr-2" />
                Filters
                <ChevronDown size={16} className="ml-2" />
              </Button>
            </div>
            
            <div className={`flex flex-wrap gap-2 ${showFilters ? 'block' : 'hidden md:flex'}`}>
              {filters.map((filter) => (
                <Button
                  key={filter}
                  variant={selectedFilter === filter ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter(filter)}
                  className={`capitalize ${
                    selectedFilter === filter 
                      ? 'bg-blue-600 text-white' 
                      : 'hover:border-blue-500 hover:text-blue-600'
                  }`}
                >
                  {filter === 'all' ? 'All Projects' : filter}
                </Button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8">
            {displayedStudies.map((study, index) => (
              <Card key={study.id} className={`overflow-hidden hover:shadow-2xl transition-all duration-500 group transform hover:-translate-y-2 bg-gradient-to-br from-white to-gray-50 border border-gray-100 hover:border-blue-200 animate-fade-in-up hover-lift hover-glow`} style={{animationDelay: `${index * 0.1}s`}}>
                <div className={`grid ${study.featured ? 'lg:grid-cols-2' : 'lg:grid-cols-3'} gap-0`}>
                  
                  {/* Project Images */}
                  {study.images.length > 0 && (
                    <div className={`${study.featured ? 'lg:col-span-1' : 'lg:col-span-1'} bg-gray-100`}>
                      <div className="grid grid-cols-1 h-full">
                        {study.images.slice(0, study.featured ? 1 : 1).map((image, imgIndex) => (
                          <div key={imgIndex} className="relative overflow-hidden h-64 lg:h-full min-h-80 rounded-lg cursor-pointer" onClick={() => viewCaseStudy(study.id)}>
                            <img
                              src={image}
                              alt={`${study.title} screenshot ${imgIndex + 1}`}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 rounded-lg"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            {/* Click to View Overlay */}
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                              <div className="bg-white rounded-full p-4 transform scale-75 group-hover:scale-100 transition-transform duration-300">
                                <Eye size={24} className="text-blue-600" />
                              </div>
                            </div>
                            
                            <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                              Click to View
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Project Content */}
                  <CardContent className={`p-8 ${study.featured ? 'lg:col-span-1' : 'lg:col-span-2'}`}>
                    <div className="h-full flex flex-col">
                      
                      {/* Header */}
                      <div className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                              {study.role}
                            </Badge>
                            <Badge variant="outline" className="text-gray-600">
                              {study.year}
                            </Badge>
                            {study.featured && (
                              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                                Featured
                              </Badge>
                            )}
                          </div>
                          {/* Project Number Badge */}
                          <div className="w-8 h-8 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center">
                            <span className="text-xs font-bold text-gray-600">#{study.id}</span>
                          </div>
                        </div>
                        
                        <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-cyan-600 group-hover:bg-clip-text transition-all duration-300">
                          {study.title}
                        </h3>
                        <p className="text-lg text-gray-600 font-medium mb-4">
                          {study.subtitle}
                        </p>
                        
                        {/* Enhanced Meta Info */}
                        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-4 mb-4">
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center space-x-2">
                              <Calendar size={16} className="text-blue-500" />
                              <div>
                                <span className="text-gray-500">Duration</span>
                                <p className="font-medium text-gray-900">{study.duration}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users size={16} className="text-blue-500" />
                              <div>
                                <span className="text-gray-500">Team Size</span>
                                <p className="font-medium text-gray-900">{study.team}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Challenge & Process Overview */}
                      <div className="flex-grow space-y-6">
                        <div className="bg-white border-l-4 border-l-orange-400 p-4 rounded-r-lg">
                          <h4 className="font-semibold text-gray-900 mb-2 flex items-center">
                            <div className="w-2 h-2 bg-orange-400 rounded-full mr-2"></div>
                            Challenge
                          </h4>
                          <p className="text-gray-600 leading-relaxed text-sm">
                            {study.challenge}
                          </p>
                        </div>
                        
                        {/* Process Highlights */}
                        <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg">
                          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                            Process Highlights
                          </h4>
                          <div className="space-y-2">
                            {study.process.slice(0, 2).map((step, stepIndex) => (
                              <div key={stepIndex} className="flex items-start space-x-2">
                                <div className="w-1 h-1 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                                <span className="text-xs text-gray-600 leading-relaxed">{step}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        {study.impact.metrics.length > 0 && (
                          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-4 rounded-lg">
                            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                              <Trophy size={16} className="mr-2 text-yellow-500" />
                              Key Results
                            </h4>
                            <div className="grid grid-cols-1 gap-2">
                              {study.impact.metrics.slice(0, 2).map((metric, metricIndex) => (
                                <div key={metricIndex} className="flex items-center space-x-2 bg-white/60 rounded px-2 py-1">
                                  <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                                  <span className="text-xs font-medium text-gray-700">{metric}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Tags & CTA */}
                      <div className="mt-6 space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {study.tags.map((tag, tagIndex) => (
                            <Badge key={tagIndex} variant="secondary" className="text-xs bg-gray-100 hover:bg-blue-100 transition-colors">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <Button 
                          onClick={() => viewCaseStudy(study.id)}
                          className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white group/btn shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                        >
                          <Eye size={16} className="mr-2 group-hover/btn:scale-110 transition-transform duration-300" />
                          View Full Design
                          <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-2 transition-transform duration-300" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>

          {/* View All Projects CTA */}
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              onClick={toggleAllProjects}
              className="border-2 border-gray-300 hover:border-blue-500 hover:text-blue-600 transition-all duration-300"
            >
              {showAllProjects ? 'Show Featured Projects' : 'View All Projects'}
              <ExternalLink size={16} className="ml-2" />
            </Button>
            <p className="text-sm text-gray-500 mt-2">
              {showAllProjects 
                ? `Showing all ${filteredStudies.length} projects` 
                : `Showing ${displayedStudies.length} featured projects of ${filteredStudies.length} total`
              }
            </p>
          </div>
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal 
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </section>
  );
};

export default Projects;