import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Palette, Sun, Moon, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function TemplateSelector({ onSelect, resumeData }) {
  const [selectedTemplate, setSelectedTemplate] = useState('neo_minimalist');
  const [selectedTheme, setSelectedTheme] = useState('light');

  const templates = [
    {
      id: 'neo_minimalist',
      name: 'Neo Minimalist',
      description: 'Clean design with neon accents and perfect spacing',
      colors: {
        light: ['#667eea', '#764ba2'],
        dark: ['#00c9ff', '#92fe9d']
      },
      features: ['Two-column layout', 'Thin dividers', 'Professional spacing']
    },
    {
      id: 'gradient_flow',
      name: 'Gradient Flow',
      description: 'Smooth gradients with elegant typography',
      colors: {
        light: ['#f093fb', '#f5576c'],
        dark: ['#a8edea', '#fed6e3']
      },
      features: ['Gradient headers', 'Rounded sections', 'Wide content blocks']
    },
    {
      id: 'tech_edge',
      name: 'Tech Edge',
      description: 'Futuristic design with glowing effects',
      colors: {
        light: ['#4facfe', '#00f2fe'],
        dark: ['#667eea', '#764ba2']
      },
      features: ['Card sections', 'Hover effects', 'Icon integration']
    }
  ];

  const handleSelect = () => {
    onSelect(selectedTemplate, selectedTheme);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">Choose Your Template</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Select a design that matches your professional style
        </p>

        {/* Theme Toggle */}
        <div className="flex justify-center gap-4 mb-8">
          <Button
            variant={selectedTheme === 'light' ? 'default' : 'outline'}
            onClick={() => setSelectedTheme('light')}
            className="rounded-xl flex items-center gap-2"
          >
            <Sun className="w-4 h-4" />
            Light Mode
          </Button>
          <Button
            variant={selectedTheme === 'dark' ? 'default' : 'outline'}
            onClick={() => setSelectedTheme('dark')}
            className="rounded-xl flex items-center gap-2"
          >
            <Moon className="w-4 h-4" />
            Dark Mode
          </Button>
        </div>
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Card 
              className={`cursor-pointer transition-all duration-300 hover-lift ${
                selectedTemplate === template.id 
                  ? 'ring-2 ring-blue-500 shadow-2xl' 
                  : 'hover:shadow-xl'
              }`}
              onClick={() => setSelectedTemplate(template.id)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-2">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ 
                        background: `linear-gradient(45deg, ${template.colors[selectedTheme][0]}, ${template.colors[selectedTheme][1]})` 
                      }}
                    ></div>
                    <div 
                      className="w-4 h-4 rounded-full opacity-70"
                      style={{ 
                        background: `linear-gradient(45deg, ${template.colors[selectedTheme][1]}, ${template.colors[selectedTheme][0]})` 
                      }}
                    ></div>
                  </div>
                  {selectedTemplate === template.id && (
                    <Badge className="bg-blue-500">Selected</Badge>
                  )}
                </div>
                
                <CardTitle className="text-xl mb-2">{template.name}</CardTitle>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {template.description}
                </p>
              </CardHeader>
              
              <CardContent>
                {/* Mini Preview */}
                <div 
                  className="h-40 rounded-lg mb-4 flex items-center justify-center text-white text-sm font-medium"
                  style={{ 
                    background: `linear-gradient(135deg, ${template.colors[selectedTheme][0]}, ${template.colors[selectedTheme][1]})` 
                  }}
                >
                  <div className="text-center">
                    <Palette className="w-8 h-8 mx-auto mb-2 opacity-80" />
                    <div>{template.name}</div>
                    <div className="text-xs opacity-70">Preview</div>
                  </div>
                </div>
                
                {/* Features */}
                <div className="space-y-2">
                  {template.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Continue Button */}
      <div className="text-center">
        <Button 
          onClick={handleSelect}
          size="lg"
          className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          Continue with {templates.find(t => t.id === selectedTemplate)?.name}
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}