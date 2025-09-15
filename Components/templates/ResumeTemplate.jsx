
import React from "react";
import { Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

export default function ResumeTemplate({ data, template, theme }) {
  const isDark = theme === 'dark';
  
  // Template-specific styling
  const getTemplateStyles = () => {
    switch (template) {
      case 'neo_minimalist':
        return {
          primary: isDark ? '#00c9ff' : '#667eea',
          secondary: isDark ? '#92fe9d' : '#764ba2',
          background: isDark ? '#1a1a2e' : '#ffffff',
          text: isDark ? '#ffffff' : '#333333',
          muted: isDark ? '#a0a0a0' : '#666666'
        };
      case 'gradient_flow':
        return {
          primary: isDark ? '#a8edea' : '#f093fb',
          secondary: isDark ? '#fed6e3' : '#f5576c',
          background: isDark ? '#0f0f23' : '#ffffff',
          text: isDark ? '#ffffff' : '#333333',
          muted: isDark ? '#a0a0a0' : '#666666'
        };
      case 'tech_edge':
        return {
          primary: isDark ? '#667eea' : '#4facfe',
          secondary: isDark ? '#764ba2' : '#00f2fe',
          background: isDark ? '#1a1a2e' : '#ffffff',
          text: isDark ? '#ffffff' : '#333333',
          muted: isDark ? '#a0a0a0' : '#666666'
        };
      default:
        return {
          primary: '#667eea',
          secondary: '#764ba2',
          background: '#ffffff',
          text: '#333333',
          muted: '#666666'
        };
    }
  };

  const styles = getTemplateStyles();

  if (template === 'neo_minimalist') {
    return <NeoMinimalistTemplate data={data} styles={styles} />;
  }
  
  if (template === 'gradient_flow') {
    return <GradientFlowTemplate data={data} styles={styles} />;
  }
  
  if (template === 'tech_edge') {
    return <TechEdgeTemplate data={data} styles={styles} />;
  }

  return <NeoMinimalistTemplate data={data} styles={styles} />;
}

// Neo Minimalist Template - Improved Layout
function NeoMinimalistTemplate({ data, styles }) {
  return (
    <div 
      style={{ 
        fontFamily: 'Poppins, sans-serif',
        backgroundColor: styles.background,
        color: styles.text,
        height: '11in',
        width: '8.5in',
        margin: '0 auto',
        display: 'flex',
        padding: '0.3in 0',
        fontSize: '9pt',
        lineHeight: 1.3,
        overflow: 'hidden'
      }}
    >
      {/* Left Column */}
      <div style={{ 
        width: '32%', 
        padding: '0.3in 0.25in', 
        color: 'white', 
        backgroundColor: styles.primary,
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem'
      }}>
        {/* Profile */}
        <div>
          <h1 style={{ 
            fontSize: '1.2rem', 
            fontWeight: '700', 
            marginBottom: '0.4rem',
            lineHeight: 1.2
          }}>
            {data.personal_info?.full_name}
          </h1>
          
          <div style={{ fontSize: '0.75rem', opacity: 0.95, lineHeight: 1.4 }}>
            {data.personal_info?.email && (
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem' }}>
                <Mail size={10} style={{ marginRight: '0.4rem', flexShrink: 0 }} />
                <span style={{ wordBreak: 'break-all' }}>{data.personal_info.email}</span>
              </div>
            )}
            {data.personal_info?.phone && (
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem' }}>
                <Phone size={10} style={{ marginRight: '0.4rem', flexShrink: 0 }} />
                <span>{data.personal_info.phone}</span>
              </div>
            )}
            {data.personal_info?.location && (
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem' }}>
                <MapPin size={10} style={{ marginRight: '0.4rem', flexShrink: 0 }} />
                <span>{data.personal_info.location}</span>
              </div>
            )}
          </div>
        </div>

        {/* Skills */}
        {data.skills && data.skills.length > 0 && (
          <div>
            <h2 style={{ 
              fontSize: '0.9rem', 
              fontWeight: '600', 
              marginBottom: '0.6rem', 
              borderBottom: '1px solid white', 
              paddingBottom: '0.2rem' 
            }}>
              Skills
            </h2>
            {data.skills.map((skillCategory, index) => (
              <div key={index} style={{ marginBottom: '0.6rem' }}>
                <h3 style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.25rem' }}>
                  {skillCategory.category}
                </h3>
                <div style={{ fontSize: '0.7rem', lineHeight: 1.3 }}>
                  {skillCategory.items?.join(' • ')}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Education */}
        {data.education && data.education.length > 0 && (
          <div>
            <h2 style={{ 
              fontSize: '0.9rem', 
              fontWeight: '600', 
              marginBottom: '0.6rem', 
              borderBottom: '1px solid white', 
              paddingBottom: '0.2rem' 
            }}>
              Education
            </h2>
            {data.education.map((edu, index) => (
              <div key={index} style={{ marginBottom: '0.6rem' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: '600', lineHeight: 1.2 }}>{edu.degree}</div>
                <div style={{ fontSize: '0.7rem', opacity: 0.9, lineHeight: 1.2 }}>{edu.institution}</div>
                {edu.graduation_date && (
                  <div style={{ fontSize: '0.7rem', opacity: 0.9 }}>{edu.graduation_date}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Column */}
      <div style={{ 
        width: '68%', 
        padding: '0.3in 0.35in',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.2rem'
      }}>
        {/* Professional Summary */}
        {data.professional_summary && (
          <div>
            <h2 style={{ 
              fontSize: '1rem', 
              fontWeight: '600', 
              marginBottom: '0.6rem', 
              color: styles.primary,
              borderBottom: `1px solid ${styles.primary}`,
              paddingBottom: '0.2rem'
            }}>
              Professional Summary
            </h2>
            <p style={{ 
              fontSize: '0.8rem', 
              lineHeight: 1.4, 
              color: styles.muted,
              textAlign: 'justify'
            }}>
              {data.professional_summary}
            </p>
          </div>
        )}

        {/* Work Experience */}
        {data.work_experience && data.work_experience.length > 0 && (
          <div style={{ flex: 1 }}>
            <h2 style={{ 
              fontSize: '1rem', 
              fontWeight: '600', 
              marginBottom: '0.6rem', 
              color: styles.primary,
              borderBottom: `1px solid ${styles.primary}`,
              paddingBottom: '0.2rem'
            }}>
              Experience
            </h2>
            {data.work_experience.map((exp, index) => (
              <div key={index} style={{ marginBottom: '0.9rem' }}>
                <div style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-start', 
                  marginBottom: '0.2rem',
                  flexWrap: 'wrap'
                }}>
                  <h3 style={{ 
                    fontSize: '0.85rem', 
                    fontWeight: '600', 
                    color: styles.text,
                    lineHeight: 1.2,
                    marginRight: '1rem'
                  }}>
                    {exp.position}
                  </h3>
                  <span style={{ 
                    fontSize: '0.7rem', 
                    color: styles.muted, 
                    whiteSpace: 'nowrap',
                    flexShrink: 0
                  }}>
                    {exp.start_date} - {exp.current ? 'Present' : exp.end_date}
                  </span>
                </div>
                <div style={{ 
                  fontSize: '0.8rem', 
                  fontWeight: '500', 
                  color: styles.primary, 
                  marginBottom: '0.3rem' 
                }}>
                  {exp.company}
                </div>
                {exp.description && (
                  <p style={{ 
                    fontSize: '0.75rem', 
                    lineHeight: 1.3, 
                    color: styles.muted, 
                    marginBottom: '0.3rem',
                    textAlign: 'justify'
                  }}>
                    {exp.description}
                  </p>
                )}
                {exp.achievements && exp.achievements.length > 0 && exp.achievements.some(a => a.trim()) && (
                  <ul style={{ 
                    fontSize: '0.75rem', 
                    lineHeight: 1.3, 
                    color: styles.muted, 
                    paddingLeft: '0.8rem', 
                    margin: 0 
                  }}>
                    {exp.achievements.filter(a => a.trim()).map((achievement, i) => (
                      <li key={i} style={{ marginBottom: '0.15rem' }}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Projects */}
        {data.projects && data.projects.length > 0 && data.projects.some(p => p.name.trim()) && (
          <div>
            <h2 style={{ 
              fontSize: '1rem', 
              fontWeight: '600', 
              marginBottom: '0.6rem', 
              color: styles.primary,
              borderBottom: `1px solid ${styles.primary}`,
              paddingBottom: '0.2rem'
            }}>
              Projects
            </h2>
            {data.projects.filter(p => p.name.trim()).map((project, index) => (
              <div key={index} style={{ marginBottom: '0.6rem' }}>
                <h3 style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '0.15rem' }}>
                  {project.name}
                </h3>
                {project.description && (
                  <p style={{ 
                    fontSize: '0.75rem', 
                    lineHeight: 1.3, 
                    color: styles.muted,
                    marginBottom: '0.15rem'
                  }}>
                    {project.description}
                  </p>
                )}
                {project.technologies && project.technologies.length > 0 && (
                  <div style={{ fontSize: '0.7rem', color: styles.primary }}>
                    Technologies: {project.technologies.join(', ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Certifications */}
        {data.certifications && data.certifications.length > 0 && data.certifications.some(c => c.name.trim()) && (
          <div>
            <h2 style={{ 
              fontSize: '1rem', 
              fontWeight: '600', 
              marginBottom: '0.6rem', 
              color: styles.primary,
              borderBottom: `1px solid ${styles.primary}`,
              paddingBottom: '0.2rem'
            }}>
              Certifications
            </h2>
            {data.certifications.filter(c => c.name.trim()).map((cert, index) => (
              <div key={index} style={{ marginBottom: '0.4rem' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: '600' }}>{cert.name}</div>
                <div style={{ fontSize: '0.7rem', color: styles.muted }}>
                  {cert.issuer} {cert.date && `• ${cert.date}`}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Gradient Flow Template
function GradientFlowTemplate({ data, styles }) {
  return (
    <div 
      style={{ 
        fontFamily: 'Poppins, sans-serif',
        backgroundColor: styles.background,
        color: styles.text,
        minHeight: '11in',
        width: '8.5in',
        margin: '0 auto'
      }}
    >
      {/* Header with Gradient */}
      <div style={{ 
        background: `linear-gradient(135deg, ${styles.primary}, ${styles.secondary})`,
        padding: '3rem 2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>
          {data.personal_info?.full_name}
        </h1>
        
        <div style={{ fontSize: '1rem', display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          {data.personal_info?.email && <span>{data.personal_info.email}</span>}
          {data.personal_info?.phone && <span>{data.personal_info.phone}</span>}
          {data.personal_info?.location && <span>{data.personal_info.location}</span>}
        </div>
      </div>

      <div style={{ padding: '2rem' }}>
        {/* Professional Summary */}
        {data.professional_summary && (
          <div style={{ 
            marginBottom: '2rem',
            background: `linear-gradient(135deg, ${styles.primary}15, ${styles.secondary}15)`,
            padding: '1.5rem',
            borderRadius: '1rem'
          }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '1rem', color: styles.primary }}>
              Professional Summary
            </h2>
            <p style={{ fontSize: '1rem', lineHeight: 1.7, color: styles.text }}>
              {data.professional_summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {data.work_experience && data.work_experience.length > 0 && (
          <div style={{ marginBottom: '2rem' }}>
            <h2 style={{ 
              fontSize: '1.3rem', 
              fontWeight: '600', 
              marginBottom: '1.5rem', 
              background: `linear-gradient(135deg, ${styles.primary}, ${styles.secondary})`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Experience
            </h2>
            {data.work_experience.map((exp, index) => (
              <div key={index} style={{ 
                marginBottom: '2rem',
                padding: '1.5rem',
                borderRadius: '1rem',
                border: `2px solid ${styles.primary}20`,
                background: `${styles.background}`
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: styles.primary }}>
                    {exp.position}
                  </h3>
                  <span style={{ fontSize: '0.9rem', color: styles.muted }}>
                    {exp.start_date} - {exp.current ? 'Present' : exp.end_date}
                  </span>
                </div>
                <h4 style={{ fontSize: '1rem', fontWeight: '500', marginBottom: '1rem', color: styles.secondary }}>
                  {exp.company}
                </h4>
                {exp.description && (
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem', color: styles.text }}>
                    {exp.description}
                  </p>
                )}
                {exp.achievements && exp.achievements.length > 0 && (
                  <ul style={{ fontSize: '0.9rem', lineHeight: 1.6, color: styles.text, paddingLeft: '1.5rem' }}>
                    {exp.achievements.map((achievement, i) => (
                      <li key={i} style={{ marginBottom: '0.5rem' }}>{achievement}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Skills and Education Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <div style={{ 
              background: `linear-gradient(135deg, ${styles.primary}10, ${styles.secondary}10)`,
              padding: '1.5rem',
              borderRadius: '1rem'
            }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', color: styles.primary }}>
                Skills
              </h2>
              {data.skills.map((skillCategory, index) => (
                <div key={index} style={{ marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem', color: styles.secondary }}>
                    {skillCategory.category}
                  </h3>
                  <p style={{ fontSize: '0.85rem', lineHeight: 1.5, color: styles.text }}>
                    {skillCategory.items?.join(' • ')}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {data.education && data.education.length > 0 && (
            <div style={{ 
              background: `linear-gradient(135deg, ${styles.secondary}10, ${styles.primary}10)`,
              padding: '1.5rem',
              borderRadius: '1rem'
            }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', color: styles.secondary }}>
                Education
              </h2>
              {data.education.map((edu, index) => (
                <div key={index} style={{ marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.25rem', color: styles.primary }}>
                    {edu.degree}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: styles.text }}>{edu.institution}</p>
                  {edu.graduation_date && (
                    <p style={{ fontSize: '0.85rem', color: styles.muted }}>{edu.graduation_date}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Tech Edge Template
function TechEdgeTemplate({ data, styles }) {
  return (
    <div 
      style={{ 
        fontFamily: 'Poppins, sans-serif',
        backgroundColor: styles.background,
        color: styles.text,
        minHeight: '11in',
        width: '8.5in',
        margin: '0 auto',
        padding: '1.5rem'
      }}
    >
      {/* Header Card */}
      <div style={{ 
        background: `linear-gradient(135deg, ${styles.primary}, ${styles.secondary})`,
        padding: '2rem',
        borderRadius: '1rem',
        marginBottom: '1.5rem',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ 
          position: 'absolute',
          top: 0,
          right: 0,
          width: '100px',
          height: '100px',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '50%',
          transform: 'translate(30px, -30px)'
        }} />
        
        <h1 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem', color: 'white', position: 'relative', zIndex: 2 }}>
          {data.personal_info?.full_name}
        </h1>
        
        <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', position: 'relative', zIndex: 2 }}>
          {data.personal_info?.email && <span>📧 {data.personal_info.email}</span>}
          {data.personal_info?.phone && <span>📞 {data.personal_info.phone}</span>}
          {data.personal_info?.location && <span>📍 {data.personal_info.location}</span>}
        </div>
      </div>

      {/* Cards Grid */}
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {/* Summary Card */}
        {data.professional_summary && (
          <div style={{ 
            background: styles.background,
            border: `2px solid ${styles.primary}30`,
            borderRadius: '1rem',
            padding: '1.5rem',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ 
              position: 'absolute',
              top: 0,
              left: 0,
              width: '4px',
              height: '100%',
              background: `linear-gradient(135deg, ${styles.primary}, ${styles.secondary})`
            }} />
            
            <h2 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', color: styles.primary }}>
              🎯 Professional Summary
            </h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: styles.text }}>
              {data.professional_summary}
            </p>
          </div>
        )}

        {/* Experience Cards */}
        {data.work_experience && data.work_experience.length > 0 && (
          <div>
            <h2 style={{ 
              fontSize: '1.3rem', 
              fontWeight: '600', 
              marginBottom: '1rem', 
              color: styles.primary,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              💼 Experience
            </h2>
            
            <div style={{ display: 'grid', gap: '1rem' }}>
              {data.work_experience.map((exp, index) => (
                <div key={index} style={{ 
                  background: styles.background,
                  border: `2px solid ${styles.secondary}30`,
                  borderRadius: '1rem',
                  padding: '1.5rem',
                  position: 'relative'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', color: styles.primary }}>
                      {exp.position}
                    </h3>
                    <span style={{ 
                      fontSize: '0.8rem', 
                      color: styles.muted,
                      background: `${styles.primary}20`,
                      padding: '0.25rem 0.75rem',
                      borderRadius: '1rem'
                    }}>
                      {exp.start_date} - {exp.current ? 'Present' : exp.end_date}
                    </span>
                  </div>
                  
                  <h4 style={{ fontSize: '1rem', fontWeight: '500', marginBottom: '1rem', color: styles.secondary }}>
                    🏢 {exp.company}
                  </h4>
                  
                  {exp.description && (
                    <p style={{ fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1rem', color: styles.text }}>
                      {exp.description}
                    </p>
                  )}
                  
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul style={{ fontSize: '0.85rem', lineHeight: 1.5, color: styles.text, paddingLeft: '1.5rem' }}>
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} style={{ marginBottom: '0.5rem' }}>⚡ {achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills and Education Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
          {/* Skills */}
          {data.skills && data.skills.length > 0 && (
            <div style={{ 
              background: styles.background,
              border: `2px solid ${styles.primary}30`,
              borderRadius: '1rem',
              padding: '1.5rem'
            }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', color: styles.primary }}>
                🚀 Skills
              </h2>
              {data.skills.map((skillCategory, index) => (
                <div key={index} style={{ marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: '600', marginBottom: '0.5rem', color: styles.secondary }}>
                    {skillCategory.category}
                  </h3>
                  <div style={{ fontSize: '0.8rem', lineHeight: 1.4, color: styles.text }}>
                    {skillCategory.items?.map((skill, i) => (
                      <span key={i} style={{ 
                        display: 'inline-block',
                        background: `${styles.primary}20`,
                        padding: '0.25rem 0.5rem',
                        borderRadius: '0.5rem',
                        margin: '0.125rem',
                        fontSize: '0.75rem'
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Education */}
          {data.education && data.education.length > 0 && (
            <div style={{ 
              background: styles.background,
              border: `2px solid ${styles.secondary}30`,
              borderRadius: '1rem',
              padding: '1.5rem'
            }}>
              <h2 style={{ fontSize: '1.2rem', fontWeight: '600', marginBottom: '1rem', color: styles.secondary }}>
                🎓 Education
              </h2>
              {data.education.map((edu, index) => (
                <div key={index} style={{ marginBottom: '1rem' }}>
                  <h3 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.25rem', color: styles.primary }}>
                    {edu.degree}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: styles.text, marginBottom: '0.25rem' }}>{edu.institution}</p>
                  {edu.graduation_date && (
                    <p style={{ fontSize: '0.8rem', color: styles.muted }}>{edu.graduation_date}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
