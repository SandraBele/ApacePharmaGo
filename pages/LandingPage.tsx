import React from 'react';
import { Link } from 'react-router-dom';
import { Play, CheckCircle, Shield, Zap, Clock, ArrowRight, Activity, Database, Wifi, Server, Link2, Pill, Stethoscope, Heart, Users, Target, Star, Phone, Mail, MapPin, BarChart3 } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Header - Exact template replication */}
      <header className="bg-white px-6 py-6 relative z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className="text-gray-900 font-bold text-xl tracking-tight">GoApace</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-12">
            <Link to="/" className="text-blue-600 font-semibold text-sm tracking-wide border-b-2 border-blue-600 pb-1">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">About</Link>
            <Link to="/products" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">Products</Link>
            <Link to="/services" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">Services</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/login" className="text-gray-700 hover:text-blue-600 transition-colors font-medium text-sm">
              Sign In
            </Link>
            <Link to="/contact" className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-sm shadow-md">
              Contact Us
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section - Stunning elevated design */}
      <section className="relative bg-gradient-to-r from-blue-200 via-gray-100 to-orange-200 min-h-[650px] flex items-center px-6 overflow-hidden">
        {/* Sophisticated background patterns */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-32 w-40 h-40 bg-white/8 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 left-16 w-56 h-56 bg-white/4 rounded-full blur-3xl"></div>
          <div className="absolute top-1/3 left-1/2 w-32 h-32 bg-yellow-300/15 rounded-full blur-2xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-pink-300/10 rounded-full blur-xl"></div>
          
          {/* Geometric grid overlay */}
          <div className="absolute inset-0 opacity-5">
            <div className="w-full h-full" style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '60px 60px'
            }}></div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Content - Enhanced typography */}
            <div className="space-y-10 text-gray-800">
              <div className="space-y-8">
                
                <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.1] tracking-tight">
                  Personalized
                  <br />
                  <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
                    Medicine
                  </span>
                  <br />
                  for Better Health
                </h1>
                
                <p className="text-sm lg:text-base text-gray-700 leading-relaxed max-w-lg font-light">
                  Advanced pharmaceutical supply chain management with AI-powered inventory optimization and <span className="font-medium text-gray-800">real-time synchronization</span> for healthcare professionals.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/register"
                  className="group bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all duration-300 inline-flex items-center justify-center shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 w-fit"
                >
                  Get Started Now
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                
                <button className="group flex items-center justify-center space-x-2 bg-white/20 backdrop-blur-sm text-gray-800 px-5 py-3 rounded-xl font-semibold border border-white/30 hover:bg-white/30 transition-all duration-300 hover:shadow-xl w-fit">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-3 h-3 ml-0.5" />
                  </div>
                  <span>Watch Demo</span>
                </button>
              </div>

              {/* Trust indicators - aligned inline */}
              <div className="flex items-center space-x-6 text-sm text-gray-700">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4 text-green-300" />
                  <span>HIPAA Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-blue-300" />
                  <span>Enterprise Security</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-yellow-300" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>

            {/* Right Visual - GoApace Dashboard Mockup */}
            <div className="relative lg:justify-self-end">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-500">
                  <div className="bg-white rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-sm">G</span>
                        </div>
                        <span className="font-semibold text-gray-900">GoApace Platform</span>
                      </div>
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                        <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                      </div>
                    </div>

                    {/* Dashboard Content */}
                    <div className="space-y-4">
                      {/* Top Stats Bar */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="bg-gradient-to-r from-emerald-50 to-green-50 p-3 rounded-lg">
                          <div className="flex items-center space-x-2 mb-1">
                            <Pill className="w-4 h-4 text-green-600" />
                            <span className="text-xs font-medium text-gray-700">Pharmacies</span>
                          </div>
                          <div className="text-lg font-bold text-green-600">260+</div>
                        </div>
                        <div className="bg-gradient-to-r from-blue-50 to-blue-50 p-3 rounded-lg">
                          <div className="flex items-center space-x-2 mb-1">
                            <Database className="w-4 h-4 text-blue-600" />
                            <span className="text-xs font-medium text-gray-700">Orders</span>
                          </div>
                          <div className="text-lg font-bold text-blue-600">15.2K</div>
                        </div>
                        <div className="bg-gradient-to-r from-orange-50 to-orange-50 p-3 rounded-lg">
                          <div className="flex items-center space-x-2 mb-1">
                            <Users className="w-4 h-4 text-orange-600" />
                            <span className="text-xs font-medium text-gray-700">Users</span>
                          </div>
                          <div className="text-lg font-bold text-orange-600">1.8K</div>
                        </div>
                      </div>

                      {/* Chart Area */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-gray-700">Real-time Activity</span>
                          <div className="flex items-center space-x-1">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-xs text-gray-600">Live</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full w-4/5 animate-pulse"></div>
                          <div className="h-2 bg-gradient-to-r from-green-400 to-green-600 rounded-full w-3/5"></div>
                          <div className="h-2 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full w-5/6 animate-pulse" style={{animationDelay: '0.5s'}}></div>
                          <div className="h-2 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full w-2/3"></div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-3">
                        <button className="bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-medium py-2 px-3 rounded-lg hover:shadow-md transition-all duration-300">
                          View Orders
                        </button>
                        <button className="border border-gray-200 text-gray-700 text-xs font-medium py-2 px-3 rounded-lg hover:bg-gray-50 transition-all duration-300">
                          Analytics
                        </button>
                      </div>
                    </div>

                    {/* Status Indicator */}
                    <div className="absolute -bottom-2 -right-2">
                      <div className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg animate-pulse">
                        Live System
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Enhanced visual design */}
      <section className="py-24 bg-white relative">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900">
              Your trusted
              <span className="text-3xl lg:text-4xl xl:text-5xl font-bold text-blue-600 ml-2">Healthcare Partner</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12 lg:gap-16 max-w-5xl mx-auto">
            {[
              {
                stat: "100%",
                title: "Success Rate",
                subtitle: "Perfect healthcare delivery",
                icon: <CheckCircle className="w-8 h-8" />,
                gradient: "from-emerald-500 to-green-600",
                bgGradient: "from-emerald-50 to-green-50"
              },
              {
                stat: "260+",
                title: "Pharmacies",
                subtitle: "Connected healthcare facilities", 
                icon: <Stethoscope className="w-8 h-8" />,
                gradient: "from-blue-500 to-blue-700",
                bgGradient: "from-blue-50 to-blue-100"
              },
              {
                stat: "99.9%",
                title: "Uptime",
                subtitle: "Reliable system performance",
                icon: <Shield className="w-8 h-8" />,
                gradient: "from-orange-500 to-orange-700",
                bgGradient: "from-orange-50 to-orange-100"
              }
            ].map((item, index) => (
              <div key={index} className="group relative">
                <div className={`bg-gradient-to-br ${item.bgGradient} rounded-3xl p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-500 text-center border border-white/50 transform group-hover:-translate-y-2 relative overflow-hidden`}>
                  {/* Background pattern */}
                  <div className="absolute inset-0 bg-white/40 backdrop-blur-sm"></div>
                  
                  {/* Icon */}
                  <div className="relative z-10 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${item.gradient} rounded-2xl mx-auto flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300`}>
                      <div className="text-white">
                        {item.icon}
                      </div>
                    </div>
                  </div>
                  
                  {/* Stats */}
                  <div className="relative z-10 space-y-4">
                    <div className={`text-4xl lg:text-5xl font-bold bg-gradient-to-br ${item.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300`}>
                      {item.stat}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                      {item.subtitle}
                    </p>
                  </div>
                  
                  {/* Decorative element */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
                  
                  {/* Subtle animation background */}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Exact template replication */}
      <section className="py-20 bg-gradient-to-r from-orange-50 via-white to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-8 leading-tight">
                  Let's Know About
                  <br />
                  Our <span className="text-blue-600">Main Goal</span>
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6 text-sm lg:text-base">
                  GoApace revolutionizes pharmaceutical supply chain management through intelligent automation, 
                  real-time inventory synchronization, and AI-powered insights. Our platform connects pharmacies, 
                  wholesalers, and healthcare providers in a seamless digital ecosystem.
                </p>
                <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
                  We ensure medication availability, reduce waste, and optimize inventory management while 
                  maintaining the highest standards of compliance and security in healthcare operations.
                </p>
              </div>

              <div className="space-y-2">
                {[
                  "Real-time inventory synchronization across all locations",
                  "AI-powered demand forecasting and automated reordering", 
                  "Complete regulatory compliance and audit trail management",
                  "Seamless ERP integration with existing healthcare systems"
                ].map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700 text-sm lg:text-base">{feature}</span>
                  </div>
                ))}
              </div>

              <Link to="/register" className="inline-flex items-center bg-blue-600 text-white px-8 py-3.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md">
                Learn More
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>

            {/* Right Image - Healthcare Technology */}
            <div className="relative lg:justify-self-end">
              <div className="relative">
                {/* Healthcare technology placeholder image */}
                <div className="w-80 h-96 lg:w-96 lg:h-[450px] bg-gradient-to-br from-cyan-100 to-blue-200 rounded-3xl shadow-xl overflow-hidden">
                  <img 
                    src="/images/healthcare-technology.jpg" 
                    alt="Healthcare Technology Solutions" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pharmaceutical Products Section - Stunning card design */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 mb-8">
              Advertise <span className="text-blue-600">Your Products</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
            {[
              {
                name: "Paracetamol",
                category: "Pain Relief Specialist",
                rating: 4.9,
                price: "$24.99",
                badge: "Best Seller",
                badgeColor: "bg-emerald-500",
                gradient: "from-blue-500 to-blue-700"
              },
              {
                name: "Amoxicillin",
                category: "Antibiotic Expert",
                rating: 4.8,
                price: "$45.50",
                badge: "Prescription",
                badgeColor: "bg-blue-500",
                gradient: "from-blue-600 to-blue-800"
              },
              {
                name: "Vitamin D3",
                category: "Supplement Specialist",
                rating: 4.9,
                price: "$18.99",
                badge: "Popular",
                badgeColor: "bg-blue-500",
                gradient: "from-blue-500 to-blue-700"
              },
              {
                name: "Insulin Syringe",
                category: "Diabetes Care",
                rating: 5.0,
                price: "$32.00",
                badge: "Essential",
                badgeColor: "bg-blue-500",
                gradient: "from-blue-600 to-blue-800"
              },
              {
                name: "BP Monitor",
                category: "Diagnostic Device",
                rating: 4.7,
                price: "$89.99",
                badge: "Digital",
                badgeColor: "bg-blue-600",
                gradient: "from-blue-600 to-blue-800"
              }
            ].map((product, index) => (
              <div key={index} className="group relative">
                {/* Main card */}
                <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 transform group-hover:-translate-y-3 relative overflow-hidden">
                  {/* Badge */}
                  <div className={`absolute top-4 right-4 ${product.badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold z-20`}>
                    {product.badge}
                  </div>
                  
                  <div className="text-center space-y-4">
                    {/* 3D Pill Bottle Image */}
                    <div className="relative mb-6">
                      <div className={`w-20 h-20 lg:w-24 lg:h-24 bg-gradient-to-br ${product.gradient} rounded-3xl mx-auto flex items-center justify-center group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                        {/* Pill bottle illustration */}
                        <div className="relative">
                          <div className="w-8 h-12 bg-white/30 rounded-lg backdrop-blur-sm border border-white/40 relative">
                            {/* Bottle cap */}
                            <div className="w-6 h-2 bg-white/50 rounded-t-lg mx-auto"></div>
                            {/* Pills inside */}
                            <div className="absolute inset-x-1 top-3 bottom-1 space-y-0.5">
                              <div className="w-1 h-1 bg-white/70 rounded-full mx-auto"></div>
                              <div className="w-1 h-1 bg-white/60 rounded-full mx-auto"></div>
                              <div className="w-1 h-1 bg-white/80 rounded-full mx-auto"></div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* Floating indicator */}
                      <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-green-400 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
                    </div>
                    
                    {/* Product Info - Fixed spacing to prevent overlap */}
                    <div className="space-y-3">
                      <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-700 transition-colors duration-300">
                        {product.name}
                      </h3>
                      <p className="text-gray-600 text-sm">{product.category}</p>
                    </div>
                    
                    {/* Rating with enhanced design */}
                    <div className="flex items-center justify-center space-x-1 py-2">
                      <div className="flex space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 transition-all duration-300 ${
                              i < Math.floor(product.rating) 
                                ? 'text-yellow-400 fill-current transform scale-110' 
                                : 'text-gray-300'
                            }`} 
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600 ml-2 font-medium">({product.rating})</span>
                    </div>
                    
                    {/* Price */}
                    <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent py-2">
                      {product.price}
                    </div>
                    
                    {/* Action Button with enhanced styling */}
                    <button className={`w-full bg-gradient-to-r ${product.gradient} text-white py-3 rounded-2xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-sm mt-4`}>
                      View Details
                    </button>
                  </div>
                  
                  {/* Subtle hover effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link 
              to="/products" 
              className="group inline-flex items-center bg-gradient-to-r from-blue-600 to-blue-800 text-white px-10 py-4 rounded-2xl font-semibold hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              View All Products
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </section>


      {/* CTA Section - Exact template replication */}
      <section className="py-20 bg-gradient-to-r from-blue-200 via-gray-100 to-orange-200 relative overflow-hidden">
        {/* Background decoration matching template */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-20 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-10 right-20 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-yellow-300/20 rounded-full blur-lg"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800 mb-6 leading-tight">
            Bring Out Your <span className="text-blue-600">Creativity</span>,
            <br />
            Service The Next Generation
          </h2>
          <p className="text-sm lg:text-base text-gray-700 mb-8 max-w-2xl mx-auto leading-relaxed">
            Transform healthcare delivery with intelligent pharmaceutical management solutions designed for the future of medical care.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/register"
              className="bg-blue-600 text-white px-8 py-3.5 rounded-lg font-bold hover:bg-blue-700 transition-colors inline-flex items-center justify-center shadow-lg"
            >
              Get Started Today
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <button className="flex items-center justify-center space-x-3 bg-white border border-gray-300 text-gray-800 px-8 py-3.5 rounded-lg font-semibold hover:bg-gray-50 transition-all shadow-lg">
              <Phone className="w-5 h-5" />
              <span>Contact Sales</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer - Exact template replication */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">G</span>
                </div>
                <span className="text-white font-bold text-xl">GoApace</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Advanced pharmaceutical supply chain management platform for modern healthcare organizations.
              </p>
              <div className="flex space-x-3">
                <div className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <span className="text-xs font-semibold">f</span>
                </div>
                <div className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <span className="text-xs font-semibold">t</span>
                </div>
                <div className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <span className="text-xs font-semibold">in</span>
                </div>
                <div className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors cursor-pointer">
                  <span className="text-xs font-semibold">ig</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Quick Links</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Products</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Services</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Inventory Management</a></li>
                <li><a href="#" className="hover:text-white transition-colors">ERP Integration</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Solutions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Analytics Platform</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-white mb-4 text-sm">Let's Connect with us</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 text-gray-400 text-sm">
                  <MapPin className="w-4 h-4 mt-0.5 text-blue-400" />
                  <span>Centurion Mall, Office LG134<br />Centurion, South Africa 0157</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400 text-sm">
                  <Phone className="w-4 h-4 text-blue-400" />
                  <span>+27 (12) 345-6789</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-400 text-sm">
                  <Mail className="w-4 h-4 text-blue-400" />
                  <span>info@goapace.com</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between">
            <div className="text-gray-400 text-sm">
              © 2025 Apace Systems (PTY) Ltd. All rights reserved.
            </div>
            <div className="flex items-center space-x-6 text-gray-400 text-sm mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Missing icon import fix
const Package = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
  </svg>
);

const TrendingUp = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
);



const Globe = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default LandingPage;