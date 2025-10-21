import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, BarChart3, Users, Bell, Shield, Zap, CheckCircle, ArrowRight, Database, Wifi, Smartphone, Globe, Clock, Target, Play, Star, Award, TrendingUp, Layers, Brain, Lock, Monitor, Heart } from 'lucide-react';

const ProductsPage: React.FC = () => {
  const [activeDemo, setActiveDemo] = useState('wholesaler');
  const [activePricing, setActivePricing] = useState('professional');

  const platforms = [
    {
      id: 'wholesaler',
      name: 'Wholesaler Command Center',
      description: 'Enterprise-grade platform for medical wholesale operations',
      icon: Package,
      gradient: 'from-blue-500 to-blue-700',
      bgGradient: 'from-blue-50 to-blue-100',
      features: ['Advanced Inventory Management', 'Multi-Location Support', 'Automated Restocking', 'Sales Analytics', 'Customer Portal']
    },
    {
      id: 'pharmacy',
      name: 'Smart Pharmacy Hub',
      description: 'Intelligent ordering and inventory system for pharmacies',
      icon: ShoppingCart,
      gradient: 'from-emerald-500 to-green-600',
      bgGradient: 'from-emerald-50 to-green-50',
      features: ['One-Click Ordering', 'Real-Time Stock Alerts', 'Expiry Management', 'Patient History', 'Insurance Integration']
    },
    {
      id: 'sales',
      name: 'Mobile Sales Force',
      description: 'Field-optimized platform for sales representatives',
      icon: Users,
      gradient: 'from-orange-500 to-orange-700',
      bgGradient: 'from-orange-50 to-orange-100',
      features: ['Offline Capability', 'Route Optimization', 'Client Management', 'Digital Catalog', 'Performance Tracking']
    },
    {
      id: 'admin',
      name: 'Executive Dashboard',
      description: 'Comprehensive analytics and system administration',
      icon: BarChart3,
      gradient: 'from-purple-500 to-purple-700',
      bgGradient: 'from-purple-50 to-purple-100',
      features: ['Real-Time Analytics', 'User Management', 'System Configuration', 'Compliance Monitoring', 'Custom Reports']
    },
    {
      id: 'patient',
      name: 'Patient Care Portal',
      description: 'Patient-centered platform for medication management and health tracking',
      icon: Heart,
      gradient: 'from-pink-500 to-rose-600',
      bgGradient: 'from-pink-50 to-rose-50',
      features: ['Prescription Tracking', 'Medication Reminders', 'Health Records', 'Doctor Communication', 'Insurance Claims']
    }
  ];

  const coreFeatures = [
    {
      icon: Brain,
      title: 'AI-Powered Intelligence',
      description: 'Machine learning algorithms predict demand, optimize inventory, and prevent stockouts before they happen.',
      gradient: 'from-blue-500 to-blue-700',
      stats: '94% accuracy in demand forecasting'
    },
    {
      icon: Wifi,
      title: 'Real-Time Synchronization',
      description: 'Instant data sync across all locations with WebSocket technology and 99.9% uptime guarantee.',
      gradient: 'from-emerald-500 to-green-600',
      stats: '< 100ms response time globally'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Military-grade encryption, HIPAA compliance, and zero-trust architecture protect sensitive data.',
      gradient: 'from-red-500 to-red-700',
      stats: 'SOC 2 Type II certified'
    },
    {
      icon: Layers,
      title: 'Seamless Integration',
      description: 'Connect with any ERP system, payment gateway, or third-party service through our robust API.',
      gradient: 'from-orange-500 to-orange-700',
      stats: '200+ integration partners'
    }
  ];

  const pricingPlans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 149,
      description: 'Perfect for small pharmacies and clinics',
      gradient: 'from-gray-500 to-gray-700',
      features: ['Up to 5,000 products', '10 user accounts', 'Basic analytics', 'Email support', 'Mobile app access'],
      popular: false
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 399,
      description: 'Ideal for growing healthcare organizations',
      gradient: 'from-blue-500 to-blue-700',
      features: ['Unlimited products', '50 user accounts', 'Advanced analytics', 'Priority support', 'ERP integration', 'Custom workflows'],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      description: 'For large-scale healthcare networks',
      gradient: 'from-purple-500 to-purple-700',
      features: ['Unlimited everything', 'Custom integrations', 'White-label options', '24/7 dedicated support', 'SLA guarantees', 'On-premise deployment'],
      popular: false
    }
  ];

  const techStack = [
    { name: 'Cloud Infrastructure', icon: Globe, description: 'AWS multi-region deployment' },
    { name: 'AI & Analytics', icon: Brain, description: 'TensorFlow and PyTorch models' },
    { name: 'Real-time Processing', icon: Zap, description: 'Event-driven architecture' },
    { name: 'Security', icon: Lock, description: 'End-to-end encryption' },
    { name: 'Mobile First', icon: Smartphone, description: 'Progressive Web App' },
    { name: 'Monitoring', icon: Monitor, description: '360° observability' }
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
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">About</Link>
            <Link to="/products" className="text-blue-600 font-semibold text-sm tracking-wide border-b-2 border-blue-600 pb-1">Products</Link>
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

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-50 via-white to-blue-50 min-h-[80vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-32 w-40 h-40 bg-blue-300/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 left-16 w-56 h-56 bg-orange-300/15 rounded-full blur-3xl animate-bounce" style={{animationDuration: '4s'}}></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center bg-gradient-to-r from-blue-100 to-blue-200 px-4 py-2 rounded-full text-blue-700 font-medium text-sm mb-6">
              <Award className="w-4 h-4 mr-2" />
              #1 Healthcare Platform 2025
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              The Future of
              <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent"> Healthcare</span>
              <br />Supply Chain
            </h1>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Experience the most advanced healthcare supply chain platform ever built. 
              AI-powered, globally scalable, and designed for the next generation of healthcare delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold inline-flex items-center justify-center">
                <Play className="w-5 h-5 mr-2" />
                Watch Demo
              </button>
              <Link to="/login" className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 font-semibold text-center">
                Start Free Trial
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-3xl p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-all duration-500">
              <div className="bg-white rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg"></div>
                    <span className="font-semibold text-gray-900">GoApace Dashboard</span>
                  </div>
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                  <div className="h-8 bg-gradient-to-r from-blue-400 to-blue-600 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Showcase - Interactive tabs */}
      <section className="py-20 bg-gradient-to-r from-blue-50 via-gray-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Five Platforms, One Ecosystem</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover how our integrated platforms work together to create the ultimate healthcare supply chain experience, now including patient care
            </p>
          </div>

          {/* Platform tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                onClick={() => setActiveDemo(platform.id)}
                className={`flex items-center space-x-3 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeDemo === platform.id
                    ? `bg-gradient-to-r ${platform.gradient} text-white shadow-lg`
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-md'
                }`}
              >
                <platform.icon className="w-5 h-5" />
                <span>{platform.name}</span>
              </button>
            ))}
          </div>

          {/* Active platform details */}
          {platforms.map((platform) => (
            activeDemo === platform.id && (
              <div key={platform.id} className="bg-white rounded-3xl shadow-xl p-8 lg:p-12 animate-fade-in">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className={`w-16 h-16 bg-gradient-to-br ${platform.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                      <platform.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">{platform.name}</h3>
                    <p className="text-gray-600 text-lg mb-6">{platform.description}</p>
                    <div className="space-y-3">
                      {platform.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <CheckCircle className={`w-5 h-5 text-${platform.gradient.split('-')[1]}-600`} />
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <button className={`mt-8 bg-gradient-to-r ${platform.gradient} text-white px-8 py-3 rounded-xl hover:shadow-lg transition-all duration-300 font-semibold`}>
                      Explore Features
                    </button>
                  </div>
                  <div className={`bg-gradient-to-br ${platform.bgGradient} rounded-2xl p-6 shadow-lg`}>
                    <div className="bg-white rounded-xl p-4 shadow-md">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-6 h-6 bg-gradient-to-br ${platform.gradient} rounded`}></div>
                            <span className="font-semibold">{platform.name}</span>
                          </div>
                          <div className="text-sm text-gray-500">Live Demo</div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-3 bg-gray-200 rounded w-full"></div>
                          <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                        </div>
                        <div className={`h-6 bg-gradient-to-r ${platform.gradient} rounded`}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          ))}
        </div>
      </section>

      {/* Core Features */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Powered by Next-Gen Technology</h2>
            <p className="text-xl text-gray-600">
              Revolutionary features that set new industry standards
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {coreFeatures.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100 group">
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 text-lg mb-4 leading-relaxed">{feature.description}</p>
                <div className={`inline-flex items-center bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent font-semibold`}>
                  <TrendingUp className="w-4 h-4 mr-2" style={{color: 'inherit'}} />
                  {feature.stats}
                </div>
                <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-3xl`}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-gradient-to-r from-blue-50 via-gray-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Built on Modern Architecture</h2>
            <p className="text-xl text-gray-600">
              Enterprise-grade technology stack ensuring reliability, security, and scalability
            </p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {techStack.map((tech, index) => (
              <div key={index} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center group">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl mx-auto flex items-center justify-center mb-4 group-hover:scale-110 transition-all duration-300">
                  <tech.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{tech.name}</h3>
                <p className="text-gray-600 text-xs">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Simple, Transparent Pricing</h2>
            <p className="text-xl text-gray-600">
              Choose the plan that scales with your business growth
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan) => (
              <div key={plan.id} className={`relative bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${plan.popular ? 'ring-4 ring-blue-200 scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="p-8">
                  <div className="text-center mb-8">
                    <div className={`w-16 h-16 bg-gradient-to-br ${plan.gradient} rounded-2xl mx-auto flex items-center justify-center mb-4`}>
                      <Star className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-6">{plan.description}</p>
                    <div className="mb-6">
                      {typeof plan.price === 'number' ? (
                        <>
                          <span className={`text-5xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                            ${plan.price}
                          </span>
                          <span className="text-gray-600">/month</span>
                        </>
                      ) : (
                        <span className={`text-4xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                          {plan.price}
                        </span>
                      )}
                    </div>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full bg-gradient-to-r ${plan.gradient} text-white py-4 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 font-semibold`}>
                    {plan.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
                  </button>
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
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Ready to Transform Healthcare?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Join thousands of healthcare organizations already using GoApace to revolutionize their supply chains.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold inline-flex items-center justify-center">
              Schedule Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <Link to="/login" className="border-2 border-blue-600 text-blue-600 px-10 py-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 font-semibold">
              Start Free Trial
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
                Revolutionizing global healthcare supply chain management through intelligent technology.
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

export default ProductsPage;
