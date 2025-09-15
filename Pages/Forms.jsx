
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  Download, 
  Trash2, 
  Edit3, 
  Calendar,
  User,
  Search
} from "lucide-react";
import { motion } from "framer-motion";
import { Resume } from "@/entities/Resume";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Forms() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = async () => {
    try {
      const fetchedResumes = await Resume.list('-updated_date');
      setResumes(fetchedResumes);
    } catch (error) {
      console.error("Error loading resumes:", error);
    }
    setLoading(false);
  };

  const deleteResume = async (id) => {
    try {
      await Resume.delete(id);
      // Remove from local state immediately for better UX
      setResumes(resumes.filter(resume => resume.id !== id));
    } catch (error) {
      console.error("Error deleting resume:", error);
      // If the delete fails, check if it's because the item doesn't exist
      if (error.response?.status === 404 || error.message?.includes('Entity not found')) {
        // Item already deleted, just remove from local state
        setResumes(resumes.filter(resume => resume.id !== id));
      } else {
        // Show error to user for other types of errors
        alert("Failed to delete resume. Please try again.");
      }
    }
  };

  const filteredResumes = resumes.filter(resume =>
    resume.personal_info?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resume.professional_summary?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
              <span className="gradient-text">My Resumes</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Manage your saved resumes and create new ones
            </p>
          </motion.div>
        </div>

        {/* Search and Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search resumes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Link to={createPageUrl("Builder")}>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <FileText className="w-4 h-4 mr-2" />
              Create New Resume
            </Button>
          </Link>
        </div>

        {/* Resume Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-300">Loading your resumes...</p>
          </div>
        ) : filteredResumes.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-semibold mb-2">No Resumes Found</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {searchTerm ? "No resumes match your search." : "You haven't created any resumes yet."}
            </p>
            <Link to={createPageUrl("Builder")}>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                Create Your First Resume
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResumes.map((resume, index) => (
              <motion.div
                key={resume.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover-lift border-0 shadow-xl glass-morphism">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="capitalize">
                        {resume.template_id?.replace('_', ' ') || 'Default'}
                      </Badge>
                      <Badge variant={resume.theme === 'dark' ? 'default' : 'secondary'}>
                        {resume.theme === 'dark' ? '🌙' : '☀️'} {resume.theme}
                      </Badge>
                    </div>
                    
                    <CardTitle className="text-lg line-clamp-2">
                      {resume.personal_info?.full_name || 'Untitled Resume'}
                    </CardTitle>
                    
                    <div className="flex items-center text-sm text-gray-500 gap-2">
                      <User className="w-4 h-4" />
                      <span>{resume.personal_info?.email || 'No email'}</span>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    {resume.professional_summary && (
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
                        {resume.professional_summary}
                      </p>
                    )}
                    
                    <div className="flex items-center text-xs text-gray-400 mb-4">
                      <Calendar className="w-3 h-3 mr-1" />
                      Updated {new Date(resume.updated_date).toLocaleDateString()}
                    </div>
                    
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-2 mb-4 text-center">
                      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2">
                        <div className="text-xs text-blue-600 font-medium">Experience</div>
                        <div className="text-sm font-bold">{resume.work_experience?.length || 0}</div>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2">
                        <div className="text-xs text-green-600 font-medium">Education</div>
                        <div className="text-sm font-bold">{resume.education?.length || 0}</div>
                      </div>
                      <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-2">
                        <div className="text-xs text-purple-600 font-medium">Skills</div>
                        <div className="text-sm font-bold">{resume.skills?.length || 0}</div>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex gap-2">
                      <Link to={createPageUrl(`Builder?id=${resume.id}`)} className="flex-1">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                        >
                          <Edit3 className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                      </Link>
                      
                      <Link to={createPageUrl(`Preview?id=${resume.id}`)} className="flex-1" target="_blank">
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full"
                        >
                          <Download className="w-3 h-3 mr-1" />
                          Download
                        </Button>
                      </Link>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteResume(resume.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
