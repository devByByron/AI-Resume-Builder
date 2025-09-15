
import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Edit, Save, CheckCircle, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Resume } from "@/entities/Resume";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

import ResumeTemplate from "../templates/ResumeTemplate";

export default function ResumePreview({ resumeData, template, theme, editingId, isStandalone = false }) {
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [scale, setScale] = useState(1);
  const previewWrapperRef = useRef(null);

  useEffect(() => {
    const calculateScale = () => {
      if (previewWrapperRef.current) {
        const wrapperWidth = previewWrapperRef.current.offsetWidth;
        const resumeWidthInPixels = 8.5 * 96;
        const cardPadding = 24 * 2;
        const effectiveWrapperWidth = wrapperWidth - cardPadding;

        if (resumeWidthInPixels > 0) {
            setScale(effectiveWrapperWidth / resumeWidthInPixels);
        } else {
            setScale(1);
        }
      }
    };

    calculateScale();
    window.addEventListener('resize', calculateScale);

    return () => {
      window.removeEventListener('resize', calculateScale);
    };
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    
    const saveData = {
      ...resumeData,
      template_id: template,
      theme: theme
    };

    try {
      if (editingId) {
        await Resume.update(editingId, saveData);
      } else {
        await Resume.create(saveData);
      }
      
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error) {
      console.error("Save error:", error);
    }
    
    setIsSaving(false);
  };

  const handleDownload = () => {
    const printStyles = `
      @media print {
        @page {
          size: 8.5in 11in;
          margin: 0;
        }
        
        body * {
          visibility: hidden;
        }
        
        #resume-print-area, #resume-print-area * {
          visibility: visible;
        }
        
        #resume-print-area {
          position: absolute;
          left: 0;
          top: 0;
          width: 8.5in;
          height: 11in;
          transform: none !important;
          overflow: hidden;
        }
        
        * {
          -webkit-print-color-adjust: exact !important;
          color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = printStyles;
    document.head.appendChild(styleSheet);
    
    window.print();
    
    setTimeout(() => {
      document.head.removeChild(styleSheet);
    }, 1000);
  };

  const Actions = () => (
    <Card className="border-0 shadow-xl glass-morphism">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-500" />
          Actions
        </CardTitle>
      </CardHeader>
    
      <CardContent className="space-y-4">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={handleDownload}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                size="lg"
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4" />
                In the print dialog, select "Save as PDF" as the destination.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
        
        <Button
          onClick={handleSave}
          disabled={isSaving || saved}
          variant="outline"
          className="w-full"
        >
          {saved ? (
            <>
              <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
              Saved!
            </>
          ) : isSaving ? (
            <>
              <Save className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              {editingId ? 'Update Resume' : 'Save Resume'}
            </>
          )}
        </Button>
        
        <Link to={createPageUrl("Builder")} className="block">
          <Button variant="outline" className="w-full">
            <Edit className="w-4 h-4 mr-2" />
            Create New Resume
          </Button>
        </Link>
      </CardContent>
    </Card>
  );

  if (isStandalone) {
    const standalonePrintStyles = `
      @media print {
        @page {
          size: 8.5in 11in;
          margin: 0;
        }
        
        body * {
          visibility: hidden;
        }
        
        #resume-print-area, #resume-print-area * {
          visibility: visible;
        }
        
        #resume-print-area {
          position: absolute;
          left: 0;
          top: 0;
          width: 8.5in;
          height: 11in;
          transform: none !important;
          overflow: hidden;
        }
        
        * {
          -webkit-print-color-adjust: exact !important;
          color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
      }
    `;
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-8">
        <style>{standalonePrintStyles}</style>
        <div 
          id="resume-print-area" 
          className="bg-white mx-auto shadow-2xl"
          style={{
            width: '8.5in',
            height: '11in'
          }}
        >
          <ResumeTemplate 
            data={resumeData}
            template={template}
            theme={theme}
          />
        </div>
        <div className="fixed top-4 right-4 w-full max-w-xs z-50">
          <Actions/>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-4">
            <span className="gradient-text">Your Resume is Ready!</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Review your professional resume and download when ready
          </p>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Resume Preview */}
        <div ref={previewWrapperRef} className="lg:col-span-3">
          <Card className="border-0 shadow-2xl p-4 sm:p-6 bg-gray-100 dark:bg-gray-800">
            <div 
              id="resume-print-area" 
              className="transition-transform duration-300 ease-in-out mx-auto bg-white"
              style={{
                width: '8.5in',
                height: '11in',
                transform: `scale(${scale})`,
                transformOrigin: 'top center',
                overflow: 'hidden'
              }}
            >
              <ResumeTemplate 
                data={resumeData}
                template={template}
                theme={theme}
              />
            </div>
          </Card>
        </div>

        {/* Actions Sidebar */}
        <div className="space-y-6">
          <Actions/>

          {/* Resume Stats */}
          <Card className="border-0 shadow-xl glass-morphism">
            <CardHeader>
              <CardTitle>Resume Analysis</CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Template:</span>
                <span className="text-sm font-medium capitalize">{template.replace('_', ' ')}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Theme:</span>
                <span className="text-sm font-medium capitalize">{theme}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-300">Sections:</span>
                <span className="text-sm font-medium">
                  {Object.values(resumeData).filter(value => 
                    value && (typeof value === 'string' ? value.trim() : Array.isArray(value) ? value.length > 0 : true)
                  ).length}
                </span>
              </div>
              
              <div className="pt-4 border-t">
                <div className="text-sm text-green-600 dark:text-green-400 font-medium">
                  ✓ ATS-Friendly Format
                </div>
                <div className="text-sm text-green-600 dark:text-green-400 font-medium">
                  ✓ Professional Design
                </div>
                <div className="text-sm text-green-600 dark:text-green-400 font-medium">
                  ✓ Mobile Optimized
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tips */}
          <Card className="border-0 shadow-xl glass-morphism">
            <CardHeader>
              <CardTitle>Pro Tips</CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <div className="text-sm text-gray-600 dark:text-gray-300">
                • Save your resume as both PDF and Word formats
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                • Customize your resume for each job application
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                • Use keywords from the job description
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">
                • Keep it to 1-2 pages maximum
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
