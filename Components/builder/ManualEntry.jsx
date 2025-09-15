
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  User,
  Briefcase,
  GraduationCap,
  Code,
  Award,
  FolderOpen,
  Plus,
  Trash2,
  ArrowRight,
  FilePlus2 // Added FilePlus2 icon for sample data button
} from "lucide-react";
import { motion } from "framer-motion";

// Define empty state for a new resume
const emptyState = {
  personal_info: { full_name: "", email: "", phone: "", location: "", linkedin: "", website: "" },
  professional_summary: "",
  work_experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: []
};

// Define sample data for demonstration
const sampleData = {
  personal_info: {
    full_name: "Angela Martinez",
    email: "angela.martinez@example.com",
    phone: "+1 (415) 555-0123",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/angelamartinez",
    website: "angelamartinez.dev"
  },
  professional_summary: "Dynamic and innovative software engineer with over 5 years of experience in designing, developing, and deploying scalable web applications that enhance user engagement. Expert in translating complex business requirements into effective technical solutions with a strong foundation in both frontend and backend development practices. Committed to fostering team collaboration and mentoring junior developers while consistently delivering high-quality code and optimizing performance.",
  work_experience: [
    {
      company: "TechNova Solutions",
      position: "Software Engineer",
      start_date: "2022-06",
      end_date: "2025-08",
      current: true,
      description: "Lead the design and development of high-traffic web applications that serve over 1 million users each month. Directed a significant architectural transition from a legacy monolithic system to a microservices-based architecture, achieving a 40% reduction in deployment times and enhanced fault isolation. Built and integrated robust REST and GraphQL APIs, supporting both mobile and web platforms. Collaborated seamlessly with cross-functional teams to gather requirements and deliver features ahead of schedule while ensuring exemplary code quality through rigorous peer reviews and automated testing frameworks. Championed a performance optimization initiative that boosted page load speeds by 35% and reduced infrastructure costs through effective cloud resource management. Mentored and guided junior engineers, cultivating a strong culture of knowledge sharing and continuous improvement within the team.",
      achievements: ["Reduced deployment times by 40% by migrating to a microservices architecture.", "Improved page load speeds by 35% through performance optimization efforts."]
    }
  ],
  education: [
    {
      institution: "University of California, Berkeley",
      degree: "Bachelor of Science",
      field: "Computer Science",
      graduation_date: "2019-12",
      gpa: "3.8"
    }
  ],
  skills: [
    { category: "Programming Languages", items: ["JavaScript (ES6+)", "Python", "Java", "SQL"] },
    { category: "Frameworks & Libraries", items: ["React", "Node.js", "Express", "Flask", "Django"] },
    { category: "Databases", items: ["PostgreSQL", "MongoDB", "MySQL"] },
    { category: "Cloud & DevOps", items: ["AWS", "Docker", "Kubernetes", "CI/CD pipelines (Github Actions, Jenkins)"] },
    { category: "Data Science", items: ["Pandas", "NumPy", "TensorFlow", "Scikit-learn"] },
    { category: "Other", items: ["REST APIs", "GraphQL", "WebSockets"] },
  ],
  projects: [
    {
      name: "SmartHome Dashboard",
      description: "Developed a centralized IoT dashboard to manage lighting, climate control, and security systems from a single interface. Features included real-time device status updates, voice command integration, and push notifications.",
      technologies: ["React", "Redux", "Firebase", "Material-UI"],
      url: "github.com/angelam/smarthome"
    }
  ],
  certifications: [
    {
      name: "AWS Certified Developer - Associate",
      issuer: "Amazon Web Services",
      date: "2023-05",
      url: ""
    }
  ]
};

export default function ManualEntry({ onComplete, initialData }) {
  const [resumeData, setResumeData] = useState(initialData || emptyState);
  const [activeTab, setActiveTab] = useState("personal");

  // Effect to load initial data if provided (e.g., for editing an existing resume)
  useEffect(() => {
    if (initialData) {
      setResumeData(prevData => ({ ...prevData, ...initialData }));
    } else {
      // If initialData is explicitly null/undefined, reset to emptyState
      setResumeData(emptyState);
    }
  }, [initialData]);

  // Function to load sample data into the form
  const loadSampleData = () => {
    setResumeData(sampleData);
  };

  const updatePersonalInfo = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personal_info: {
        ...prev.personal_info,
        [field]: value
      }
    }));
  };

  const addWorkExperience = () => {
    setResumeData(prev => ({
      ...prev,
      work_experience: [
        ...prev.work_experience,
        {
          company: "",
          position: "",
          start_date: "",
          end_date: "",
          current: false, // Added 'current' field for tracking
          description: "",
          achievements: [""] // Initialize with an empty achievement
        }
      ]
    }));
  };

  const updateWorkExperience = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      work_experience: prev.work_experience.map((exp, i) =>
        i === index ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const removeWorkExperience = (index) => {
    setResumeData(prev => ({
      ...prev,
      work_experience: prev.work_experience.filter((_, i) => i !== index)
    }));
  };

  const updateAchievement = (expIndex, achIndex, value) => {
    setResumeData(prev => ({
      ...prev,
      work_experience: prev.work_experience.map((exp, i) =>
        i === expIndex
          ? { ...exp, achievements: exp.achievements.map((ach, j) => (j === achIndex ? value : ach)) }
          : exp
      )
    }));
  };

  const addAchievement = (expIndex) => {
    setResumeData(prev => ({
      ...prev,
      work_experience: prev.work_experience.map((exp, i) =>
        i === expIndex ? { ...exp, achievements: [...exp.achievements, ""] } : exp
      )
    }));
  };

  const removeAchievement = (expIndex, achIndex) => {
    setResumeData(prev => ({
      ...prev,
      work_experience: prev.work_experience.map((exp, i) =>
        i === expIndex
          ? { ...exp, achievements: exp.achievements.filter((_, j) => j !== achIndex) }
          : exp
      )
    }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        {
          institution: "",
          degree: "",
          field: "",
          graduation_date: "",
          gpa: ""
        }
      ]
    }));
  };

  const updateEducation = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map((edu, i) =>
        i === index ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const removeEducation = (index) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const addProject = () => {
    setResumeData(prev => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          name: "",
          description: "",
          technologies: [],
          url: ""
        }
      ]
    }));
  };

  const updateProject = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map((proj, i) =>
        i === index ? { ...proj, [field]: value } : proj
      )
    }));
  };

  const removeProject = (index) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter((_, i) => i !== index)
    }));
  };

  const addCertification = () => {
    setResumeData(prev => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        {
          name: "",
          issuer: "",
          date: "",
          url: ""
        }
      ]
    }));
  };

  const updateCertification = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.map((cert, i) =>
        i === index ? { ...cert, [field]: value } : cert
      )
    }));
  };

  const removeCertification = (index) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter((_, i) => i !== index)
    }));
  };

  const addSkillCategory = () => {
    setResumeData(prev => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          category: "",
          items: []
        }
      ]
    }));
  };

  const updateSkillCategory = (index, field, value) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map((skill, i) =>
        i === index ? { ...skill, [field]: value } : skill
      )
    }));
  };

  const addSkillItem = (categoryIndex, skill) => {
    if (!skill.trim()) return;

    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map((skillCat, i) =>
        i === categoryIndex
          ? { ...skillCat, items: [...skillCat.items, skill.trim()] }
          : skillCat
      )
    }));
  };

  const removeSkillItem = (categoryIndex, itemIndex) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.map((skillCat, i) =>
        i === categoryIndex
          ? { ...skillCat, items: skillCat.items.filter((_, idx) => idx !== itemIndex) }
          : skillCat
      )
    }));
  };

  const validateData = () => {
    return (
      resumeData.personal_info.full_name.trim() !== "" &&
      resumeData.personal_info.email.trim() !== ""
    );
  };

  const handleSubmit = () => {
    if (validateData()) {
      onComplete(resumeData);
    }
  };

  const tabConfig = [
    { id: "personal", label: "Personal", icon: User },
    { id: "summary", label: "Summary", icon: User },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "skills", label: "Skills", icon: Code },
    { id: "projects", label: "Projects", icon: FolderOpen },
    { id: "certifications", label: "Certifications", icon: Award }
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <Card className="border-0 shadow-xl glass-morphism">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <CardTitle className="text-2xl font-bold">
                Craft Your RezGen Resume
              </CardTitle>
              <p className="text-gray-600 dark:text-gray-300">
                Fill out each section to build your comprehensive resume
              </p>
            </div>
            <Button onClick={loadSampleData} variant="outline" className="shrink-0">
              <FilePlus2 className="w-4 h-4 mr-2" />
              Load Sample Data
            </Button>
          </div>
        </CardHeader>

        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-4 lg:grid-cols-7 mb-8 bg-gray-100 dark:bg-gray-800">
              {tabConfig.map((tab) => (
                <TabsTrigger
                  key={tab.id}
                  value={tab.id}
                  className="flex items-center gap-2 text-xs lg:text-sm"
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Personal Information */}
            <TabsContent value="personal" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-500" />
                  Personal Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="full_name">Full Name *</Label>
                    <Input
                      id="full_name"
                      value={resumeData.personal_info.full_name}
                      onChange={(e) => updatePersonalInfo('full_name', e.target.value)}
                      placeholder="John Doe"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={resumeData.personal_info.email}
                      onChange={(e) => updatePersonalInfo('email', e.target.value)}
                      placeholder="john@example.com"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={resumeData.personal_info.phone}
                      onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={resumeData.personal_info.location}
                      onChange={(e) => updatePersonalInfo('location', e.target.value)}
                      placeholder="San Francisco, CA"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="linkedin">LinkedIn Profile</Label>
                    <Input
                      id="linkedin"
                      value={resumeData.personal_info.linkedin}
                      onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                      placeholder="linkedin.com/in/johndoe"
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="website">Website/Portfolio</Label>
                    <Input
                      id="website"
                      value={resumeData.personal_info.website}
                      onChange={(e) => updatePersonalInfo('website', e.target.value)}
                      placeholder="johndoe.com"
                      className="mt-1"
                    />
                  </div>
                </div>
              </motion.div>
            </TabsContent>

            {/* Professional Summary */}
            <TabsContent value="summary" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-500" />
                  Professional Summary
                </h3>

                <div>
                  <Label htmlFor="summary">Summary</Label>
                  <Textarea
                    id="summary"
                    value={resumeData.professional_summary}
                    onChange={(e) => setResumeData(prev => ({ ...prev, professional_summary: e.target.value }))}
                    placeholder="Write a compelling summary of your professional background, key skills, and career achievements..."
                    className="mt-1 h-32"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Tip: Focus on your most relevant experience and quantifiable achievements
                  </p>
                </div>
              </motion.div>
            </TabsContent>

            {/* Work Experience */}
            <TabsContent value="experience" className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2"><Briefcase className="w-5 h-5 text-blue-500" />Work Experience</h3>
                  <Button onClick={addWorkExperience} size="sm" variant="outline"><Plus className="w-4 h-4 mr-2" />Add Experience</Button>
                </div>
                <div className="space-y-6">
                  {resumeData.work_experience.map((exp, index) => (
                    <ExperienceEditor
                      key={index}
                      experience={exp}
                      index={index}
                      onUpdate={updateWorkExperience}
                      onRemove={removeWorkExperience}
                      onUpdateAchievement={updateAchievement}
                      onAddAchievement={addAchievement}
                      onRemoveAchievement={removeAchievement}
                    />
                  ))}
                </div>
                {resumeData.work_experience.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No work experience added yet</p>
                      <p className="text-sm">Click "Add Experience" to get started</p>
                    </div>
                  )}
              </motion.div>
            </TabsContent>

            {/* Education */}
            <TabsContent value="education" className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2"><GraduationCap className="w-5 h-5 text-blue-500" />Education</h3>
                  <Button onClick={addEducation} size="sm" variant="outline"><Plus className="w-4 h-4 mr-2" />Add Education</Button>
                </div>
                <div className="space-y-6">
                  {resumeData.education.map((edu, index) => (
                    <EducationEditor
                      key={index}
                      education={edu}
                      index={index}
                      onUpdate={updateEducation}
                      onRemove={removeEducation}
                    />
                  ))}
                </div>
                {resumeData.education.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <GraduationCap className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No education details added yet</p>
                      <p className="text-sm">Click "Add Education" to get started</p>
                    </div>
                  )}
              </motion.div>
            </TabsContent>

            {/* Skills */}
            <TabsContent value="skills" className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <Code className="w-5 h-5 text-blue-500" />
                    Skills
                  </h3>
                  <Button onClick={addSkillCategory} size="sm" variant="outline">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Category
                  </Button>
                </div>

                <div className="space-y-6">
                  {resumeData.skills.map((skillCategory, categoryIndex) => (
                    <SkillCategoryEditor
                      key={categoryIndex}
                      category={skillCategory}
                      onUpdateCategory={(field, value) => updateSkillCategory(categoryIndex, field, value)}
                      onAddSkill={(skill) => addSkillItem(categoryIndex, skill)}
                      onRemoveSkill={(itemIndex) => removeSkillItem(categoryIndex, itemIndex)}
                      onRemoveCategory={() => {
                        setResumeData(prev => ({
                          ...prev,
                          skills: prev.skills.filter((_, i) => i !== categoryIndex)
                        }));
                      }}
                    />
                  ))}

                  {resumeData.skills.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <Code className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No skill categories added yet</p>
                      <p className="text-sm">Click "Add Category" to get started</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </TabsContent>

            {/* Projects */}
            <TabsContent value="projects" className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2"><FolderOpen className="w-5 h-5 text-blue-500" />Projects</h3>
                  <Button onClick={addProject} size="sm" variant="outline"><Plus className="w-4 h-4 mr-2" />Add Project</Button>
                </div>
                <div className="space-y-6">
                  {resumeData.projects.map((proj, index) => (
                    <ProjectEditor
                      key={index}
                      project={proj}
                      index={index}
                      onUpdate={updateProject}
                      onRemove={removeProject}
                    />
                  ))}
                </div>
                {resumeData.projects.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <FolderOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No projects added yet</p>
                      <p className="text-sm">Click "Add Project" to get started</p>
                    </div>
                  )}
              </motion.div>
            </TabsContent>

            {/* Certifications */}
            <TabsContent value="certifications" className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2"><Award className="w-5 h-5 text-blue-500" />Certifications</h3>
                  <Button onClick={addCertification} size="sm" variant="outline"><Plus className="w-4 h-4 mr-2" />Add Certification</Button>
                </div>
                <div className="space-y-6">
                  {resumeData.certifications.map((cert, index) => (
                    <CertificationEditor
                      key={index}
                      certification={cert}
                      index={index}
                      onUpdate={updateCertification}
                      onRemove={removeCertification}
                    />
                  ))}
                </div>
                {resumeData.certifications.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                      <Award className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No certifications added yet</p>
                      <p className="text-sm">Click "Add Certification" to get started</p>
                    </div>
                  )}
              </motion.div>
            </TabsContent>

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t">
              <div className="text-sm text-gray-500">
                * Required fields
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!validateData()}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                Continue to Templates
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

// Experience Editor
function ExperienceEditor({ experience, index, onUpdate, onRemove, onUpdateAchievement, onAddAchievement, onRemoveAchievement }) {
  const [isCurrent, setIsCurrent] = useState(experience.current || false);

  // Sync internal state with prop changes, especially if initialData changes or sample data is loaded
  useEffect(() => {
    setIsCurrent(experience.current || false);
  }, [experience.current]);


  const handleCurrentChange = (checked) => {
    setIsCurrent(checked);
    onUpdate(index, 'current', checked);
    if (checked) {
      const today = new Date();
      // Format: YYYY-MM for month input type
      const currentDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
      onUpdate(index, 'end_date', currentDate);
    } else {
      // If unchecked, clear the end date or set to a default empty string
      // Or keep the last manually entered date if that's desired behavior
      onUpdate(index, 'end_date', '');
    }
  };

  return (
    <Card className="p-4 bg-gray-50 dark:bg-gray-800">
      <div className="flex justify-end mb-2">
        <Button variant="ghost" size="icon" onClick={() => onRemove(index)} className="text-red-500 hover:bg-red-100 dark:hover:bg-900/50"><Trash2 className="w-4 h-4" /></Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><Label htmlFor={`company-${index}`}>Company</Label><Input id={`company-${index}`} value={experience.company} onChange={(e) => onUpdate(index, 'company', e.target.value)} placeholder="Company Name" /></div>
        <div><Label htmlFor={`position-${index}`}>Position</Label><Input id={`position-${index}`} value={experience.position} onChange={(e) => onUpdate(index, 'position', e.target.value)} placeholder="Job Title" /></div>
        <div><Label htmlFor={`start_date-${index}`}>Start Date</Label><Input id={`start_date-${index}`} type="month" value={experience.start_date} onChange={(e) => onUpdate(index, 'start_date', e.target.value)} /></div>
        <div>
          <Label htmlFor={`end_date-${index}`}>End Date</Label>
          <Input
            id={`end_date-${index}`}
            type="month"
            value={experience.end_date}
            onChange={(e) => onUpdate(index, 'end_date', e.target.value)}
            disabled={isCurrent}
          />
          <div className="flex items-center mt-2">
            <input
              type="checkbox"
              id={`current-${index}`}
              checked={isCurrent}
              onChange={(e) => handleCurrentChange(e.target.checked)}
              className="mr-2"
            />
            <Label htmlFor={`current-${index}`} className="text-sm">Currently working here</Label>
          </div>
        </div>
      </div>
      <div className="mt-4"><Label htmlFor={`description-${index}`}>Description</Label><Textarea id={`description-${index}`} value={experience.description} onChange={(e) => onUpdate(index, 'description', e.target.value)} placeholder="Briefly describe your role" /></div>
      <div className="mt-4 space-y-2">
        <Label>Achievements</Label>
        {experience.achievements.map((ach, achIndex) => (
          <div key={achIndex} className="flex items-center gap-2">
            <Input
              id={`achievement-${index}-${achIndex}`}
              value={ach}
              onChange={(e) => onUpdateAchievement(index, achIndex, e.target.value)}
              placeholder="e.g., Increased sales by 20%"
            />
            <Button variant="ghost" size="icon" onClick={() => onRemoveAchievement(index, achIndex)} className="text-red-500 shrink-0"><Trash2 className="w-4 h-4" /></Button>
          </div>
        ))}
        <Button size="sm" variant="outline" onClick={() => onAddAchievement(index)}><Plus className="w-4 h-4 mr-2" />Add Achievement</Button>
      </div>
    </Card>
  );
}

// Education Editor
function EducationEditor({ education, index, onUpdate, onRemove }) {
  // If `graduation_date` is empty or in the future, we consider it "currently studying".
  const [isCurrent, setIsCurrent] = useState(() => {
    const isGraduationDateEmpty = !education.graduation_date;
    const isGraduationDateInFuture = education.graduation_date && new Date(education.graduation_date + "-01") > new Date();
    return isGraduationDateEmpty || isGraduationDateInFuture;
  });

  // Sync internal state with prop changes, especially if initialData changes or sample data is loaded
  useEffect(() => {
    const isGraduationDateEmpty = !education.graduation_date;
    const isGraduationDateInFuture = education.graduation_date && new Date(education.graduation_date + "-01") > new Date();
    setIsCurrent(isGraduationDateEmpty || isGraduationDateInFuture);
  }, [education.graduation_date]);

  const handleCurrentChange = (checked) => {
    setIsCurrent(checked);
    if (checked) {
      const today = new Date();
      // Format: YYYY-MM for month input type
      const currentDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`;
      onUpdate(index, 'graduation_date', currentDate); // Set to current month if "currently studying"
    } else {
      // If unchecked, clear the graduation date
      onUpdate(index, 'graduation_date', '');
    }
  };

  return (
    <Card className="p-4 bg-gray-50 dark:bg-gray-800">
       <div className="flex justify-end mb-2">
        <Button variant="ghost" size="icon" onClick={() => onRemove(index)} className="text-red-500 hover:bg-red-100 dark:hover:bg-900/50"><Trash2 className="w-4 h-4" /></Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><Label htmlFor={`institution-${index}`}>Institution</Label><Input id={`institution-${index}`} value={education.institution} onChange={(e) => onUpdate(index, 'institution', e.target.value)} placeholder="University Name" /></div>
        <div><Label htmlFor={`degree-${index}`}>Degree</Label><Input id={`degree-${index}`} value={education.degree} onChange={(e) => onUpdate(index, 'degree', e.target.value)} placeholder="e.g., Bachelor of Science" /></div>
        <div><Label htmlFor={`field-${index}`}>Field of Study</Label><Input id={`field-${index}`} value={education.field} onChange={(e) => onUpdate(index, 'field', e.target.value)} placeholder="e.g., Computer Science" /></div>
        <div>
          <Label htmlFor={`graduation_date-${index}`}>Graduation Date</Label>
          <Input
            id={`graduation_date-${index}`}
            type="month"
            value={education.graduation_date}
            onChange={(e) => onUpdate(index, 'graduation_date', e.target.value)}
            disabled={isCurrent} // Disable if currently studying
          />
          <div className="flex items-center mt-2">
            <input
              type="checkbox"
              id={`current-edu-${index}`}
              checked={isCurrent}
              onChange={(e) => handleCurrentChange(e.target.checked)}
              className="mr-2"
            />
            <Label htmlFor={`current-edu-${index}`} className="text-sm">Currently studying here</Label>
          </div>
        </div>
        <div><Label htmlFor={`gpa-${index}`}>GPA</Label><Input id={`gpa-${index}`} value={education.gpa} onChange={(e) => onUpdate(index, 'gpa', e.target.value)} placeholder="e.g., 3.8" /></div>
      </div>
    </Card>
  );
}

// Project Editor
function ProjectEditor({ project, index, onUpdate, onRemove }) {
  return (
    <Card className="p-4 bg-gray-50 dark:bg-gray-800">
      <div className="flex justify-end mb-2">
        <Button variant="ghost" size="icon" onClick={() => onRemove(index)} className="text-red-500 hover:bg-red-100 dark:hover:bg-900/50"><Trash2 className="w-4 h-4" /></Button>
      </div>
      <div className="space-y-4">
        <div><Label htmlFor={`project_name-${index}`}>Project Name</Label><Input id={`project_name-${index}`} value={project.name} onChange={(e) => onUpdate(index, 'name', e.target.value)} placeholder="Project Title" /></div>
        <div><Label htmlFor={`project_description-${index}`}>Description</Label><Textarea id={`project_description-${index}`} value={project.description} onChange={(e) => onUpdate(index, 'description', e.target.value)} placeholder="Describe the project" /></div>
        <div><Label htmlFor={`project_technologies-${index}`}>Technologies (comma separated)</Label><Input id={`project_technologies-${index}`} value={project.technologies.join(', ')} onChange={(e) => onUpdate(index, 'technologies', e.target.value.split(',').map(t => t.trim()))} placeholder="React, Node.js, etc." /></div>
        <div><Label htmlFor={`project_url-${index}`}>Project URL</Label><Input id={`project_url-${index}`} value={project.url} onChange={(e) => onUpdate(index, 'url', e.target.value)} placeholder="https://example.com" /></div>
      </div>
    </Card>
  );
}

// Certification Editor
function CertificationEditor({ certification, index, onUpdate, onRemove }) {
  return (
    <Card className="p-4 bg-gray-50 dark:bg-gray-800">
      <div className="flex justify-end mb-2">
        <Button variant="ghost" size="icon" onClick={() => onRemove(index)} className="text-red-500 hover:bg-red-100 dark:hover:bg-900/50"><Trash2 className="w-4 h-4" /></Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><Label htmlFor={`cert_name-${index}`}>Certification Name</Label><Input id={`cert_name-${index}`} value={certification.name} onChange={(e) => onUpdate(index, 'name', e.target.value)} placeholder="Certification Title" /></div>
        <div><Label htmlFor={`cert_issuer-${index}`}>Issuer</Label><Input id={`cert_issuer-${index}`} value={certification.issuer} onChange={(e) => onUpdate(index, 'issuer', e.target.value)} placeholder="e.g., Google" /></div>
        <div><Label htmlFor={`cert_date-${index}`}>Date Issued</Label><Input id={`cert_date-${index}`} type="month" value={certification.date} onChange={(e) => onUpdate(index, 'date', e.target.value)} /></div>
        <div><Label htmlFor={`cert_url-${index}`}>Credential URL</Label><Input id={`cert_url-${index}`} value={certification.url} onChange={(e) => onUpdate(index, 'url', e.target.value)} placeholder="https://credential.link" /></div>
      </div>
    </Card>
  );
}

// Skill Category Editor Component
function SkillCategoryEditor({ category, onUpdateCategory, onAddSkill, onRemoveSkill, onRemoveCategory }) {
  const [newSkill, setNewSkill] = useState("");

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      onAddSkill(newSkill);
      setNewSkill("");
    }
  };

  return (
    <Card className="p-4 bg-gray-50 dark:bg-gray-800">
      <div className="flex items-center gap-4 mb-4">
        <Input
          value={category.category}
          onChange={(e) => onUpdateCategory('category', e.target.value)}
          placeholder="e.g., Programming Languages"
          className="flex-1"
        />
        <Button
          variant="outline"
          size="icon"
          onClick={onRemoveCategory}
          className="text-red-500 hover:text-red-700"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex gap-2 mb-4">
        <Input
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder="Add a skill..."
          onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
        />
        <Button onClick={handleAddSkill} size="sm">
          <Plus className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.items.map((skill, index) => (
          <Badge
            key={index}
            variant="secondary"
            className="flex items-center gap-1 px-3 py-1"
          >
            {skill}
            <button
              onClick={() => onRemoveSkill(index)}
              className="ml-1 hover:text-red-500"
            >
              ×
            </button>
          </Badge>
        ))}
      </div>
    </Card>
  );
}
