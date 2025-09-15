import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, Download, Sparkles, Palette, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

import TemplatePreview from "../components/templates/TemplatePreview";

export default function Templates() {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedTheme, setSelectedTheme] = useState('light');

  const templates = [
    {
      id: 'neo_minimalist',
      name: 'Neo Minimalist',
      description: 'Clean, modern design with neon accents and perfect spacing',
      category: 'Minimalist',
      colors: {
        light: ['#667eea', '#764ba2'],
        dark: ['#00c9ff', '#92fe9d']
      },
      features: ['Two-column layout', 'Thin dividers', 'Subtle highlights', 'Professional spacing'],
      bestFor: ['Software Engineers', 'Designers', 'Consultants']
    },
    {
      id: 'gradient_flow',
      name: 'Gradient Flow',
      description: 'Smooth gradients with elegant typography and flowing sections',
      category: 'Creative',
      colors: {
        light: ['#f093fb', '#f5576c'],
        dark: ['#a8edea', '#fed6e3']
      },
      features: ['Gradient headers', 'Rounded sections', 'Fade animations', 'Wide content blocks'],
      bestFor: ['Marketing', 'Sales', 'Creative Roles']
    },
    {
      id: 'tech_edge',
      name: 'Tech Edge',
      description: 'Futuristic design with glowing effects and tech-inspired elements',
      category: 'Futuristic',
      colors: {
        light: ['#4facfe', '#00f2fe'],
        dark: ['#667eea', '#764ba2']
      },
      features: ['Card sections', 'Hover effects', 'Animated borders', 'Icon integration'],
      bestFor: ['Tech Professionals', 'Data Scientists', 'Engineers']
    }
  ];

  const sampleData = {
    personal_info: {
      full_name: "Alexandra Thompson",
      email: "alexandra.thompson@email.com",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      linkedin: "linkedin.com/in/alexandrathompson"
    },
    professional_summary: "Experienced software engineer with 5+ years in full-stack development, specializing in React, Node.js, and cloud technologies.",
    work_experience: [
      {
        company: "TechCorp Inc.",
        position: "Senior Software Engineer",
        start_date: "2021-03",
        end_date: "Present",
        current: true,
        description: "Led development of scalable web applications serving 1M+ users",
        achievements: [
          "Reduced load times by 40% through performance optimization",
          "Mentored 3 junior developers and improved team productivity by 25%"
        ]
      }
    ],
    education: [
      {
        institution: "Stanford University",
        degree: "Bachelor of Science",
        field: "Computer Science",
        graduation_date: "2019-05"
      }
    ],
    skills: [
      {
        category: "Programming",
        items: ["JavaScript", "Python", "React", "Node.js", "AWS"]
      }
    ]
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Resume Templates</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Choose from our collection of professionally designed, ATS-friendly templates
            </p>
            
            <div className="flex justify-center gap-4 mb-8">
              <Button
                variant={selectedTheme === 'light' ? 'default' : 'outline'}
                onClick={() => setSelectedTheme('light')}
                className="rounded-xl"
              >
                Light Mode
              </Button>
              <Button
                variant={selectedTheme === 'dark' ? 'default' : 'outline'}
                onClick={() => setSelectedTheme('dark')}
                className="rounded-xl"
              >
                Dark Mode
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {templates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full hover-lift border-2 hover:border-blue-500 transition-all duration-300 group">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="outline" className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border-blue-200">
                      {template.category}
                    </Badge>
                    <div className="flex gap-2">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ background: `linear-gradient(45deg, ${template.colors[selectedTheme][0]}, ${template.colors[selectedTheme][1]})` }}
                      ></div>
                      <div 
                        className="w-4 h-4 rounded-full opacity-70"
                        style={{ background: `linear-gradient(45deg, ${template.colors[selectedTheme][1]}, ${template.colors[selectedTheme][0]})` }}
                      ></div>
                    </div>
                  </div>
                  
                  <CardTitle className="text-xl mb-2">{template.name}</CardTitle>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {template.description}
                  </p>
                </CardHeader>
                
                <CardContent className="pt-0">
                  {/* Preview */}
                  <div className="mb-6 relative overflow-hidden rounded-lg border-2 border-gray-200 dark:border-gray-700 group-hover:border-blue-300 transition-all duration-300">
                    <div className="h-48 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 flex items-center justify-center">
                      <div className="text-center">
                        <Palette className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <span className="text-sm text-gray-500">Template Preview</span>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Button
                        variant="outline"
                        size="sm"
                        className="bg-white text-black border-0"
                        onClick={() => setSelectedTemplate(template)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        Preview
                      </Button>
                    </div>
                  </div>
                  
                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Sparkles className="w-4 h-4 mr-2 text-blue-500" />
                      Key Features
                    </h4>
                    <div className="space-y-1">
                      {template.features.map((feature, i) => (
                        <div key={i} className="text-sm text-gray-600 dark:text-gray-300 flex items-center">
                          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Best For */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Zap className="w-4 h-4 mr-2 text-purple-500" />
                      Best For
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {template.bestFor.map((role, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <Button
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      onClick={() => setSelectedTemplate(template)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Preview Template
                    </Button>
                    
                    <Link to={createPageUrl("Builder")} className="block">
                      <Button variant="outline" className="w-full">
                        Use This Template
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Template Preview Modal */}
        {selectedTemplate && (
          <TemplatePreview
            template={selectedTemplate}
            theme={selectedTheme}
            sampleData={sampleData}
            onClose={() => setSelectedTemplate(null)}
          />
        )}

        {/* CTA Section */}
        <div className="text-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Create Your Resume?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Start building with any of our professional templates
            </p>
            
            <Link to={createPageUrl("Builder")}>
              <Button size="lg" className="px-8 py-4 text-lg font-semibold rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Start Building Now
                <Sparkles className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}