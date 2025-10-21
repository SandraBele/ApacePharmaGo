import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, Globe, Award, CheckCircle, ArrowRight, Heart, Target, Zap, Building2, Star, TrendingUp, Lightbulb, Rocket, Crown, Trophy, Medal } from 'lucide-react';

const AboutPage: React.FC = () => {
  const [activeYear, setActiveYear] = useState(2025);

  const timelineEvents = [
    { year: 2020, title: "Foundation", description: "GoApace was born from a vision to revolutionize global healthcare supply chains", icon: Rocket },
    { year: 2021, title: "First Innovation", description: "Launched real-time inventory tracking that changed the game for healthcare providers", icon: Lightbulb },
    { year: 2022, title: "Global Expansion", description: "Expanded to serve healthcare networks across multiple continents", icon: Globe },
    { year: 2023, title: "AI Integration", description: "Introduced predictive analytics and intelligent demand forecasting", icon: Target },
    { year: 2024, title: "Industry Recognition", description: "Awarded 'Best Healthcare Technology Platform' by Global Health Innovation Council", icon: Trophy },
    { year: 2025, title: "Future Forward", description: "Leading the next generation of healthcare supply chain transformation", icon: Crown }
  ];

  const achievements = [
    { number: "10M+", label: "Lives Impacted", icon: Heart, gradient: "from-red-500 to-pink-600" },
    { number: "50+", label: "Countries Served", icon: Globe, gradient: "from-blue-500 to-blue-700" },
    { number: "99.9%", label: "Platform Uptime", icon: Shield, gradient: "from-emerald-500 to-green-600" },
    { number: "1B+", label: "Orders Processed", icon: TrendingUp, gradient: "from-orange-500 to-orange-700" }
  ];

  const values = [
    {
      icon: Shield,
      title: "Trust & Security",
      description: "Protecting sensitive healthcare data with military-grade security",
      gradient: "from-blue-500 to-blue-700",
      bgGradient: "from-blue-50 to-blue-100"
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "Pioneering cutting-edge solutions that define industry standards",
      gradient: "from-orange-500 to-orange-700",
      bgGradient: "from-orange-50 to-orange-100"
    },
    {
      icon: Heart,
      title: "Patient-Centric",
      description: "Every decision is guided by improving patient outcomes globally",
      gradient: "from-red-500 to-pink-600",
      bgGradient: "from-red-50 to-pink-50"
    },
    {
      icon: Users,
      title: "Global Collaboration",
      description: "Building bridges between healthcare stakeholders worldwide",
      gradient: "from-emerald-500 to-green-600",
      bgGradient: "from-emerald-50 to-green-50"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white px-6 py-6 shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="text-gray-900 font-bold text-xl tracking-tight">GoApace</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-12">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide">Home</Link>
            <Link to="/about" className="text-blue-600 font-semibold text-sm tracking-wide border-b-2 border-blue-600 pb-1">About</Link>
            <Link to="/products" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">Products</Link>
            <Link to="/services" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">Services</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-sm">
              Sign In
            </Link>
            <Link to="/contact" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 font-semibold text-sm">
              Contact Us
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section - Animated gradient */}
      <section className="relative bg-gradient-to-r from-blue-200 via-gray-100 to-orange-200 min-h-[70vh] flex items-center overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-32 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 left-16 w-56 h-56 bg-white/5 rounded-full blur-3xl animate-bounce" style={{animationDuration: '3s'}}></div>
          <div className="absolute top-1/3 left-1/2 w-32 h-32 bg-yellow-300/20 rounded-full blur-2xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <div className="animate-fade-in-up">
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6">
              Revolutionizing
              <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent"> Healthcare</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
              We're not just a technology company - we're healthcare innovators 
              transforming how the world accesses life-saving medicines and supplies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold">
                Our Story
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 font-semibold">
                Watch Video
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Bar */}
      <section className="py-16 bg-gradient-to-r from-orange-50 via-white to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group">
                <div className={`w-16 h-16 bg-gradient-to-br ${achievement.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                  <achievement.icon className="w-8 h-8 text-white" />
                </div>
                <div className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r ${achievement.gradient} bg-clip-text text-transparent mb-2`}>
                  {achievement.number}
                </div>
                <p className="text-gray-600 font-medium">{achievement.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 bg-gradient-to-r from-blue-50 via-gray-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Innovation Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Six years of relentless innovation, groundbreaking achievements, and global impact
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 to-orange-500 rounded-full"></div>
            
            <div className="space-y-16">
              {timelineEvents.map((event, index) => (
                <div 
                  key={event.year}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'} group cursor-pointer`}
                  onClick={() => setActiveYear(event.year)}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-12 text-right' : 'pl-12'}`}>
                    <div className={`bg-white p-6 rounded-xl shadow-lg border-2 transition-all duration-300 ${activeYear === event.year ? 'border-blue-500 shadow-xl scale-105' : 'border-gray-200 group-hover:border-blue-300'}`}>
                      <div className={`text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-700 bg-clip-text text-transparent mb-2`}>
                        {event.year}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline node */}
                  <div className={`w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shadow-lg relative z-10 transition-all duration-300 ${activeYear === event.year ? 'scale-125' : 'group-hover:scale-110'}`}>
                    <event.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision - Dynamic cards */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="relative group">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-blue-200">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-all duration-300">
                    <Rocket className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  To democratize healthcare access worldwide by creating the most intelligent, 
                  efficient, and secure supply chain platform that connects every healthcare 
                  provider with life-saving medicines and medical supplies.
                </p>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-blue-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl"></div>
              </div>
            </div>

            <div className="relative group">
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-orange-200">
                <div className="flex items-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-700 rounded-2xl flex items-center justify-center mr-6 group-hover:scale-110 transition-all duration-300">
                    <Crown className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900">Our Vision</h2>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">
                  To become the global standard for healthcare supply chain excellence, 
                  where every patient worldwide has instant access to the medicines they need, 
                  delivered through the most advanced technology platform ever created.
                </p>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-orange-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values - Interactive grid */}
      <section className="py-20 bg-gradient-to-r from-blue-50 via-gray-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Our Core Values</h2>
            <p className="text-xl text-gray-600">The principles that drive every decision we make</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="relative group">
                <div className={`bg-gradient-to-br ${value.bgGradient} p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-white/50 text-center`}>
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-2xl mx-auto flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300 mb-6`}>
                    <value.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${value.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team - Modern cards */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Visionary Leadership</h2>
            <p className="text-xl text-gray-600">
              World-class leaders driving global healthcare innovation
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. Michael Chen",
                role: "CEO & Founder",
                gradient: "from-blue-500 to-blue-700",
                description: "Former VP of Digital Health at Johnson & Johnson, leading global healthcare transformation with 20+ years of experience."
              },
              {
                name: "Sarah Williams",
                role: "Chief Technology Officer",
                gradient: "from-emerald-500 to-green-600",
                description: "Ex-Google Cloud Healthcare architect, pioneering AI-driven supply chain solutions for the next generation."
              },
              {
                name: "Dr. James Rodriguez",
                role: "Chief Medical Officer",
                gradient: "from-orange-500 to-orange-700",
                description: "Board-certified physician and former WHO advisor, ensuring our platform serves real-world healthcare needs."
              }
            ].map((leader, index) => (
              <div key={index} className="relative group">
                <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                  <div className={`w-24 h-24 bg-gradient-to-br ${leader.gradient} rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                    <span className="text-white font-bold text-2xl">{leader.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">{leader.name}</h3>
                  <p className={`bg-gradient-to-r ${leader.gradient} bg-clip-text text-transparent font-semibold mb-4 text-center`}>{leader.role}</p>
                  <p className="text-gray-600 text-sm text-center leading-relaxed">{leader.description}</p>
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${leader.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-blue-200 via-gray-100 to-orange-200 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-32 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 left-16 w-56 h-56 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Join the Healthcare Revolution</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Be part of the transformation that's improving healthcare outcomes for millions worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold inline-flex items-center justify-center">
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/products" className="border-2 border-blue-600 text-blue-600 px-10 py-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 font-semibold">
              Explore Platform
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">G</span>
                </div>
                <span className="text-white font-bold text-xl">GoApace</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Revolutionizing global healthcare supply chain management through intelligent technology and seamless connectivity.
              </p>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link to="/products" className="hover:text-white transition-colors">Products</Link></li>
                <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Integration</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Partners</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2025 GoApace. All rights reserved. | Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;
