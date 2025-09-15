
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Edit3, Sparkles, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import BuilderSteps from "../Components/builder/BuilderSteps.jsx";
import UploadSection from "../components/builder/UploadSection";
import ManualEntry from "../components/builder/ManualEntry";
import TemplateSelector from "../components/builder/TemplateSelector";
import AIEnhancement from "../components/builder/AIEnhancement";
import ResumePreview from "../components/builder/ResumePreview";
import { Resume } from "@/entities/Resume";

export default function Builder() {
  const [currentStep, setCurrentStep] = useState(0);
  const [buildMethod, setBuildMethod] = useState(null); // 'upload' or 'manual'
  const [resumeData, setResumeData] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState('neo_minimalist');
  const [theme, setTheme] = useState('light');
  const [editingId, setEditingId] = useState(null);
  const [initialData, setInitialData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (id) {
      setEditingId(id);
      const loadData = async () => {
        try {
          const data = await Resume.get(id);
          setInitialData(data);
          setBuildMethod('manual');
          setCurrentStep(1);
        } catch (error) {
          console.error("Failed to load resume for editing:", error);
          // Optionally, handle error state or redirect
        } finally {
          setIsLoading(false);
        }
      };
      loadData();
    } else {
      setIsLoading(false);
    }
  }, []);

  const steps = [
    { title: "Choose Method", icon: FileText },
    { title: "Enter Details", icon: Edit3 },
    { title: "Select Template", icon: Sparkles },
    { title: "AI Enhancement", icon: Sparkles },
    { title: "Final Preview", icon: FileText }
  ];

  const handleMethodSelect = (method) => {
    setBuildMethod(method);
    setCurrentStep(1);
  };

  const handleDataComplete = (data) => {
    setResumeData(data);
    setCurrentStep(2);
  };

  const handleTemplateSelect = (templateId, themeMode) => {
    setSelectedTemplate(templateId);
    setTheme(themeMode);
    setCurrentStep(3);
  };

  const handleAIComplete = (enhancedData) => {
    setResumeData(enhancedData);
    setCurrentStep(4);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">Build Your Resume</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Follow our guided process to create your perfect resume
            </p>
          </motion.div>

          {/* Steps */}
          <BuilderSteps 
            steps={steps} 
            currentStep={currentStep} 
            onStepClick={setCurrentStep}
          />
        </div>

        {/* Content */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            {/* Step 0: Choose Method */}
            {currentStep === 0 && (
              <motion.div
                key="method"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-2 gap-8"
              >
                <Card 
                  className="hover-lift cursor-pointer border-2 hover:border-blue-500 transition-all duration-300"
                  onClick={() => handleMethodSelect('upload')}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                      <Upload className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Upload Existing Resume</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                      Upload your current resume PDF and let our AI extract all the information automatically. 
                      Quick and effortless way to get started.
                    </p>
                    <div className="mt-6 text-center">
                      <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                        Choose Upload Method
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card 
                  className="hover-lift cursor-pointer border-2 hover:border-purple-500 transition-all duration-300"
                  onClick={() => handleMethodSelect('manual')}
                >
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-600 flex items-center justify-center mx-auto mb-4">
                      <Edit3 className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl">Manual Entry</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-300 text-center leading-relaxed">
                      Enter your information step by step using our intuitive forms. 
                      Perfect for creating a resume from scratch or major updates.
                    </p>
                    <div className="mt-6 text-center">
                      <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700">
                        Start Manual Entry
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Step 1: Data Entry */}
            {currentStep === 1 && (
              <motion.div
                key="entry"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                {buildMethod === 'upload' ? (
                  <UploadSection onComplete={handleDataComplete} />
                ) : (
                  <ManualEntry onComplete={handleDataComplete} initialData={initialData} />
                )}
              </motion.div>
            )}

            {/* Step 2: Template Selection */}
            {currentStep === 2 && (
              <motion.div
                key="template"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <TemplateSelector 
                  onSelect={handleTemplateSelect}
                  resumeData={resumeData}
                />
              </motion.div>
            )}

            {/* Step 3: AI Enhancement */}
            {currentStep === 3 && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <AIEnhancement 
                  resumeData={resumeData}
                  onComplete={handleAIComplete}
                />
              </motion.div>
            )}

            {/* Step 4: Final Preview */}
            {currentStep === 4 && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <ResumePreview 
                  resumeData={resumeData}
                  template={selectedTemplate}
                  theme={theme}
                  editingId={editingId}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
