
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { FileText, Palette, Sparkles, Moon, Sun, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Layout({ children, currentPageName }) {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved) setDarkMode(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const navigationItems = [
    { title: "Home", url: createPageUrl("Home"), icon: FileText },
    { title: "Builder", url: createPageUrl("Builder"), icon: Sparkles },
    { title: "Templates", url: createPageUrl("Templates"), icon: Palette },
    { title: "Forms", url: createPageUrl("Forms"), icon: FileText },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        
        :root {
          --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          --accent-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          --tech-gradient: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          --surface-light: #ffffff;
          --surface-dark: #0f0f23;
          --text-light: #1a1a1a;
          --text-dark: #ffffff;
          --border-light: rgba(0,0,0,0.1);
          --border-dark: rgba(255,255,255,0.2);
        }
        
        .dark {
          --primary-gradient: linear-gradient(135deg, #00c9ff 0%, #92fe9d 100%);
          --accent-gradient: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
          --tech-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        
        * {
          font-family: 'Poppins', sans-serif;
        }
        
        body {
          background: ${darkMode ? 'var(--surface-dark)' : 'var(--surface-light)'};
          color: ${darkMode ? 'var(--text-dark)' : 'var(--text-light)'};
          transition: all 0.3s ease;
        }
        
        .gradient-text {
          background: var(--primary-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .glass-morphism {
          background: ${darkMode 
            ? 'rgba(255, 255, 255, 0.05)' 
            : 'rgba(255, 255, 255, 0.25)'
          };
          backdrop-filter: blur(10px);
          border: 1px solid ${darkMode 
            ? 'rgba(255, 255, 255, 0.1)' 
            : 'rgba(255, 255, 255, 0.3)'
          };
        }
        
        .hover-lift {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .hover-lift:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient-flow 4s ease infinite;
        }
        
        @keyframes gradient-flow {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        .floating-animation {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
      
      <div className={`min-h-screen transition-all duration-300 ${darkMode ? 'dark bg-gray-900' : 'bg-gray-50'}`}>
        {/* Navigation */}
        <nav className="sticky top-0 z-50 glass-morphism">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <Link to={createPageUrl("Home")} className="flex items-center space-x-3 group">
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                    <Sparkles className="w-2 h-2 text-white" />
                  </div>
                </div>
                <div>
                  <h1 className="text-xl font-bold gradient-text">RezGen</h1>
                  <p className="text-xs text-gray-500">Professional Generator</p>
                </div>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                {navigationItems.map((item) => (
                  <Link
                    key={item.title}
                    to={item.url}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 hover:bg-white/10 ${
                      location.pathname === item.url
                        ? 'bg-white/20 shadow-lg'
                        : ''
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="font-medium">{item.title}</span>
                  </Link>
                ))}
              </div>

              {/* Theme Toggle & Mobile Menu */}
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setDarkMode(!darkMode)}
                  className="rounded-xl hover:bg-white/10"
                >
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </Button>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden rounded-xl hover:bg-white/10"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>
              </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div className="md:hidden py-4 border-t border-white/20">
                <div className="flex flex-col space-y-2">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.title}
                      to={item.url}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 hover:bg-white/10 ${
                        location.pathname === item.url
                          ? 'bg-white/20'
                          : ''
                      }`}
                    >
                      <item.icon className="w-4 h-4" />
                      <span className="font-medium">{item.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <footer className="py-8 border-t border-white/20 glass-morphism">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <FileText className="w-5 h-5 text-blue-500" />
              <span className="font-semibold gradient-text">RezGen</span>
            </div>
            <p className="text-sm opacity-70">
              Powered by AI • Built for Professionals • Designed for Success
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
