
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Sparkles, 
  Zap, 
  ArrowRight, 
  Loader2, 
  CheckCircle,
  RefreshCw,
  Wand2
} from "lucide-react";
import { motion } from "framer-motion";
import { InvokeLLM } from "@/integrations/Core";

export default function AIEnhancement({ resumeData, onComplete }) {
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [enhancedData, setEnhancedData] = useState(null);
  const [selectedEnhancements, setSelectedEnhancements] = useState([]);
  
  const enhancements = [
    {
      id: 'summary',
      title: 'Professional Summary',
      description: 'Craft a compelling professional summary that highlights your key achievements',
      icon: Wand2
    },
    {
      id: 'experience',
      title: 'Work Experience',
      description: 'Optimize job descriptions with action verbs and quantifiable results',
      icon: Zap
    },
    {
      id: 'keywords',
      title: 'ATS Keywords',
      description: 'Add industry-relevant keywords to improve applicant tracking system scores',
      icon: Sparkles
    },
    {
      id: 'achievements',
      title: 'Achievement Focus',
      description: 'Transform responsibilities into quantifiable achievements and impact',
      icon: CheckCircle
    }
  ];

  const toggleEnhancement = (enhancementId) => {
    setSelectedEnhancements(prev => 
      prev.includes(enhancementId)
        ? prev.filter(id => id !== enhancementId)
        : [...prev, enhancementId]
    );
  };

  const runEnhancement = async () => {
    setIsEnhancing(true);
    
    try {
      const prompt = `
        You are a professional resume writer with 15+ years of experience. 
        Please enhance the following resume data based on these requirements:
        
        Selected Enhancements: ${selectedEnhancements.map(id => 
          enhancements.find(e => e.id === id)?.title
        ).join(', ')}
        
        Resume Data:
        ${JSON.stringify(resumeData, null, 2)}
        
        Please provide enhanced content that:
        ${selectedEnhancements.includes('summary') ? '- Creates a compelling 2-3 sentence professional summary' : ''}
        ${selectedEnhancements.includes('experience') ? '- Rewrites work experience with strong action verbs and quantified results' : ''}
        ${selectedEnhancements.includes('keywords') ? '- Incorporates relevant industry keywords naturally' : ''}
        ${selectedEnhancements.includes('achievements') ? '- Focuses on achievements rather than just responsibilities' : ''}
        
        Return the enhanced resume in the exact same JSON structure, but with improved content.
        Make sure all enhancements are professional, truthful, and maintain the original facts.
      `;

      const response = await InvokeLLM({
        prompt,
        response_json_schema: {
          "type": "object",
          "properties": {
            "personal_info": {
              "type": "object",
              "properties": {
                "full_name": {"type": "string"},
                "email": {"type": "string"},
                "phone": {"type": "string"},
                "location": {"type": "string"},
                "linkedin": {"type": "string"},
                "website": {"type": "string"},
                "profile_image_url": {"type": "string"}
              }
            },
            "professional_summary": {"type": "string"},
            "work_experience": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "company": {"type": "string"},
                  "position": {"type": "string"},
                  "start_date": {"type": "string"},
                  "end_date": {"type": "string"},
                  "current": {"type": "boolean"},
                  "description": {"type": "string"},
                  "achievements": {
                    "type": "array",
                    "items": {"type": "string"}
                  }
                }
              }
            },
            "education": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "institution": {"type": "string"},
                  "degree": {"type": "string"},
                  "field": {"type": "string"},
                  "graduation_date": {"type": "string"},
                  "gpa": {"type": "string"}
                }
              }
            },
            "skills": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "category": {"type": "string"},
                  "items": {
                    "type": "array",
                    "items": {"type": "string"}
                  }
                }
              }
            },
            "projects": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "name": {"type": "string"},
                  "description": {"type": "string"},
                  "technologies": {
                    "type": "array",
                    "items": {"type": "string"}
                  },
                  "url": {"type": "string"}
                }
              }
            },
            "certifications": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "name": {"type": "string"},
                  "issuer": {"type": "string"},
                  "date": {"type": "string"},
                  "url": {"type": "string"}
                }
              }
            }
          }
        }
      });
      
      setEnhancedData(response);
    } catch (error) {
      console.error("Enhancement error:", error);
    }
    
    setIsEnhancing(false);
  };

  const handleContinue = () => {
    onComplete(enhancedData || resumeData);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            <span className="gradient-text">AI Enhancement</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Let our AI optimize your resume content for maximum impact
          </p>
        </motion.div>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Enhancement Options */}
        <div>
          <Card className="border-0 shadow-xl glass-morphism">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-blue-500" />
                Available Enhancements
              </CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {enhancements.map((enhancement) => (
                <motion.div
                  key={enhancement.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className={`cursor-pointer transition-all duration-300 ${
                      selectedEnhancements.includes(enhancement.id)
                        ? 'ring-2 ring-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'hover:shadow-md'
                    }`}
                    onClick={() => toggleEnhancement(enhancement.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          selectedEnhancements.includes(enhancement.id)
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-500'
                        }`}>
                          <enhancement.icon className="w-5 h-5" />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">{enhancement.title}</h3>
                            {selectedEnhancements.includes(enhancement.id) && (
                              <Badge className="bg-blue-500">Selected</Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                            {enhancement.description}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
              
              <div className="pt-4 border-t">
                <Button
                  onClick={runEnhancement}
                  disabled={selectedEnhancements.length === 0 || isEnhancing}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700"
                  size="lg"
                >
                  {isEnhancing ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Enhancing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      Enhance Resume ({selectedEnhancements.length} selected)
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview/Results */}
        <div>
          <Card className="border-0 shadow-xl glass-morphism">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Enhancement Results
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              {!enhancedData ? (
                <div className="text-center py-12 text-gray-500">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Select enhancements and click "Enhance Resume"</p>
                  <p className="text-sm mt-2">Your AI-improved content will appear here</p>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-4"
                >
                  <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="font-semibold text-green-700 dark:text-green-300">
                        Enhancement Complete!
                      </span>
                    </div>
                    <p className="text-sm text-green-600 dark:text-green-400">
                      Your resume has been optimized with AI-generated improvements
                    </p>
                  </div>
                  
                  {selectedEnhancements.includes('summary') && enhancedData.professional_summary && (
                    <div>
                      <h4 className="font-semibold mb-2">Enhanced Professional Summary:</h4>
                      <Textarea 
                        value={enhancedData.professional_summary}
                        onChange={(e) => setEnhancedData(prev => ({
                          ...prev,
                          professional_summary: e.target.value
                        }))}
                        className="h-24"
                      />
                    </div>
                  )}
                  
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={runEnhancement}
                      disabled={isEnhancing}
                      className="flex-1"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Re-enhance
                    </Button>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Continue Button */}
      <div className="text-center mt-8">
        <Button 
          onClick={handleContinue}
          size="lg"
          className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
        >
          Continue to Preview
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
}
