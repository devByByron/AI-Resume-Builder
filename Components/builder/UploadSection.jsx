import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, FileText, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { UploadFile, ExtractDataFromUploadedFile } from "@/integrations/Core";
import { Resume } from "@/entities/Resume";

export default function UploadSection({ onComplete }) {
  const [file, setFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type === "application/pdf") {
      setFile(droppedFile);
      setError(null);
    } else {
      setError("Please upload a PDF file only");
    }
  };

  const handleFileInput = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
      setError(null);
    } else {
      setError("Please upload a PDF file only");
    }
  };

  const handleUploadAndExtract = async () => {
    if (!file) return;

    try {
      setIsUploading(true);
      setError(null);

      // Upload file
      const { file_url } = await UploadFile({ file });
      
      setIsUploading(false);
      setIsExtracting(true);

      // Extract data using Resume schema
      const result = await ExtractDataFromUploadedFile({
        file_url,
        json_schema: Resume.schema()
      });

      setIsExtracting(false);

      if (result.status === "success" && result.output) {
        onComplete(result.output);
      } else {
        setError("Could not extract data from the resume. Please try manual entry or check if the PDF is readable.");
      }
    } catch (error) {
      setIsUploading(false);
      setIsExtracting(false);
      setError("An error occurred while processing your resume. Please try again.");
      console.error("Upload/Extract error:", error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="border-0 shadow-xl glass-morphism">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center flex items-center justify-center gap-3">
            <Upload className="w-6 h-6 text-blue-500" />
            Upload Your Resume
          </CardTitle>
          <p className="text-center text-gray-600 dark:text-gray-300">
            Upload your existing resume PDF and let AI extract all the information
          </p>
        </CardHeader>
        
        <CardContent>
          {/* Upload Zone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ${
              dragActive
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                : "border-gray-300 dark:border-gray-600 hover:border-blue-400"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf"
              onChange={handleFileInput}
              className="hidden"
            />

            {!file ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Upload className="w-12 h-12 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold mb-3">
                  Drag & Drop Your Resume Here
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Or click to browse and select your PDF resume
                </p>
                
                <Button
                  size="lg"
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  Browse Files
                </Button>
                
                <p className="text-xs text-gray-500 mt-4">
                  Supported format: PDF only • Max size: 10MB
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <div className="flex items-center justify-center gap-3">
                  <FileText className="w-8 h-8 text-blue-500" />
                  <div>
                    <p className="font-semibold">{file.name}</p>
                    <p className="text-sm text-gray-500">
                      {(file.size / (1024 * 1024)).toFixed(2)} MB
                    </p>
                  </div>
                  <CheckCircle className="w-6 h-6 text-green-500" />
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => {
                    setFile(null);
                    setError(null);
                  }}
                >
                  Choose Different File
                </Button>
              </motion.div>
            )}
          </div>

          {/* Error Display */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3"
            >
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-red-700 dark:text-red-300">{error}</p>
            </motion.div>
          )}

          {/* Action Button */}
          {file && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-8 text-center"
            >
              <Button
                size="lg"
                onClick={handleUploadAndExtract}
                disabled={isUploading || isExtracting}
                className="px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : isExtracting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Extracting Information...
                  </>
                ) : (
                  <>
                    Process Resume
                    <CheckCircle className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
              
              <p className="text-sm text-gray-500 mt-3">
                This may take 10-30 seconds depending on your resume complexity
              </p>
            </motion.div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}