import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  BookOpen, 
  ExternalLink, 
  Calendar, 
  Award,
  Users,
  TrendingUp
} from 'lucide-react';
import { publications } from '../data/mock';

const Publications = () => {
  const handlePublicationLink = (link) => {
    if (link === '#') {
      alert('Publication link will be available once published');
    } else {
      window.open(link, '_blank', 'noopener noreferrer');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Published':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Co-author':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'In Progress':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <section id="publications" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Research & Publications
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Contributing to academic knowledge at the intersection of design, 
              technology, marketing, and consumer behavior
            </p>
          </div>

          {/* Research Focus Areas */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center p-6 bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="text-white" size={28} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Marketing Education</h4>
                <p className="text-gray-600 text-sm">
                  Career readiness and modern marketing curriculum development
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-white" size={28} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">Consumer Behavior</h4>
                <p className="text-gray-600 text-sm">
                  Digital transformation impact on consumer decision-making
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 bg-white hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="text-white" size={28} />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">AI in Education</h4>
                <p className="text-gray-600 text-sm">
                  Artificial intelligence applications in higher education
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Publications List */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <BookOpen className="mr-3 text-blue-600" size={24} />
              Published Work & Research
            </h3>

            {publications.map((publication, index) => (
              <Card key={index} className="bg-white hover:shadow-lg transition-shadow group">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between space-y-4 md:space-y-0">
                    <div className="flex-grow">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                          <BookOpen className="text-blue-600" size={20} />
                        </div>
                        
                        <div className="flex-grow">
                          <h4 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                            {publication.title}
                          </h4>
                          
                          <div className="flex flex-wrap items-center gap-3 mb-3">
                            <Badge className={getStatusColor(publication.status)}>
                              {publication.status}
                            </Badge>
                            <div className="flex items-center text-sm text-gray-600">
                              <Calendar size={14} className="mr-1" />
                              {publication.year}
                            </div>
                          </div>
                          
                          <p className="text-gray-600 font-medium mb-2">
                            {publication.journal}
                          </p>
                          
                          {publication.status === 'In Progress' && (
                            <p className="text-sm text-orange-600 italic">
                              Currently in review process
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePublicationLink(publication.link)}
                        className="hover:border-blue-500 hover:text-blue-600"
                        disabled={publication.link === '#'}
                      >
                        {publication.status === 'In Progress' ? 'Coming Soon' : 'Read Paper'}
                        {publication.link !== '#' && <ExternalLink size={14} className="ml-2" />}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Research Impact */}
          <Card className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 border-0">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Research Impact & Collaboration
              </h3>
              <p className="text-gray-600 text-lg mb-6 max-w-4xl mx-auto">
                My research focuses on the intersection of technology, education, and consumer behavior. 
                I collaborate with academic institutions and industry partners to bridge the gap between 
                theoretical knowledge and practical application in UX design and marketing.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">ORCID</div>
                  <p className="text-gray-600 mb-2">Verified Research Profile</p>
                  <p className="text-sm text-gray-500">0009-0001-9078-5336</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-600 mb-2">3</div>
                  <p className="text-gray-600 mb-2">Active Research Projects</p>
                  <p className="text-sm text-gray-500">Marketing, AI, Consumer Behavior</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Publications;