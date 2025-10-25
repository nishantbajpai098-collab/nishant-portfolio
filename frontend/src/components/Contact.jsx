import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  Mail, 
  Linkedin, 
  ExternalLink, 
  BookOpen,
  MapPin,
  Send,
  CheckCircle,
  Phone,
  MessageSquare
} from 'lucide-react';
import { personalInfo } from '../data/mock';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    projectType: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds (mock behavior)
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        company: '',
        message: '',
        projectType: ''
      });
    }, 3000);
  };

  const projectTypes = [
    'UX/UI Design Project',
    'Product Strategy Consultation', 
    'Design System Development',
    'User Research & Testing',
    'Healthcare Platform Design',
    'Other'
  ];

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Let's Build the Future
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to create AI-powered user experiences that transform industries? 
              Let's collaborate on building intelligent UX solutions that make a difference.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Get In Touch
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  I'm always interested in discussing new opportunities, whether it's a 
                  full-time position, freelance project, or collaborative research initiative.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-4">
                <Card className="border-l-4 border-l-blue-500 hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="text-blue-500" size={20} />
                      <div>
                        <div className="font-semibold text-gray-900">Email</div>
                        <a 
                          href={`mailto:${personalInfo.email}`}
                          className="text-blue-600 hover:text-blue-800 transition-colors"
                        >
                          {personalInfo.email}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <Linkedin className="text-purple-500" size={20} />
                      <div>
                        <div className="font-semibold text-gray-900">LinkedIn</div>
                        <a 
                          href={`https://${personalInfo.linkedin}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple-600 hover:text-purple-800 transition-colors flex items-center space-x-1"
                        >
                          <span>Connect with me</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-green-500 hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <MapPin className="text-green-500" size={20} />
                      <div>
                        <div className="font-semibold text-gray-900">Location</div>
                        <div className="text-gray-600">{personalInfo.location}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-orange-500 hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <BookOpen className="text-orange-500" size={20} />
                      <div>
                        <div className="font-semibold text-gray-900">Portfolio</div>
                        <a 
                          href={`https://${personalInfo.behance}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-orange-600 hover:text-orange-800 transition-colors flex items-center space-x-1"
                        >
                          <span>View on Behance</span>
                          <ExternalLink size={12} />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Availability Status */}
              <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <Badge className="bg-green-100 text-green-800">Available</Badge>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Open to New Opportunities
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Currently seeking UX/Product Design roles and consulting opportunities. 
                    Expected graduation: 2026.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-2 border-gray-100 hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  {!isSubmitted ? (
                    <>
                      <div className="flex items-center space-x-2 mb-6">
                        <MessageSquare className="text-blue-600" size={24} />
                        <h3 className="text-xl font-bold text-gray-900">
                          Start a Conversation
                        </h3>
                      </div>

                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Name *
                            </label>
                            <Input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                              placeholder="Your full name"
                              required
                              className="w-full"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email *
                            </label>
                            <Input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="your.email@company.com"
                              required
                              className="w-full"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company / Organization
                          </label>
                          <Input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="Your company name"
                            className="w-full"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Project Type
                          </label>
                          <select 
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleInputChange}
                            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="">Select project type</option>
                            {projectTypes.map((type, index) => (
                              <option key={index} value={type}>{type}</option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Message *
                          </label>
                          <Textarea
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            placeholder="Tell me about your project, timeline, and how I can help..."
                            rows={5}
                            required
                            className="w-full"
                          />
                        </div>

                        <Button 
                          type="submit" 
                          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3"
                        >
                          <Send size={16} className="mr-2" />
                          Send Message
                        </Button>

                        <p className="text-xs text-gray-500 text-center">
                          I'll get back to you within 24 hours
                        </p>
                      </form>
                    </>
                  ) : (
                    <div className="text-center py-12">
                      <CheckCircle className="text-green-500 mx-auto mb-4" size={64} />
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-gray-600">
                        Thanks for reaching out. I'll review your message and get back to you soon.
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;