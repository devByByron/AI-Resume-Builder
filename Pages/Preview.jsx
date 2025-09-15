import React, { useState, useEffect } from "react";
import { Resume } from "@/entities/Resume";
import ResumePreview from "../components/builder/ResumePreview";
import { motion } from "framer-motion";

export default function PreviewPage() {
  const [resumeData, setResumeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (id) {
      const loadResume = async () => {
        try {
          const data = await Resume.get(id);
          setResumeData(data);
        } catch (err) {
          setError("Could not load the resume. Please check the ID and try again.");
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      loadResume();
    } else {
      setError("No resume ID provided.");
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      {resumeData && (
        <ResumePreview
          resumeData={resumeData}
          template={resumeData.template_id}
          theme={resumeData.theme}
          editingId={resumeData.id}
          isStandalone={true}
        />
      )}
    </motion.div>
  );
}