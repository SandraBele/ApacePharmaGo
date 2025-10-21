import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Settings, Users, Headphones, BookOpen, Zap, Shield, Clock, CheckCircle, ArrowRight, Phone, Mail, Globe, Database, Cog, GraduationCap, LifeBuoy, Rocket, BarChart3, Target, Award, TrendingUp, Star, Crown, Layers, Brain, Timer } from 'lucide-react';

const ServicesPage: React.FC = () => {
  const [activeService, setActiveService] = useState('implementation');
  const [selectedPlan, setSelectedPlan] = useState('accelerated');

  const serviceCategories = [
    {
      id: 'implementation',
      name: 'Lightning Implementation',
      icon: Rocket,
      gradient: 'from-blue-500 to-blue-700',
      bgGradient: 'from-blue-50 to-blue-100',
      description: 'Get live in weeks, not months with our proven methodology',
      timeline: '2-6 weeks',
      outcome: '3x faster than industry average'
    },
    {
      id: 'optimization',
      name: 'Performance Acceleration',
      icon: TrendingUp,
      gradient: 'from-emerald-500 to-green-600',
      bgGradient: 'from-emerald-50 to-green-50',
      description: 'Continuous optimization that delivers measurable ROI',
      timeline: 'Ongoing',
      outcome: '40% efficiency improvement'
    },
    {
      id: 'support',
      name: 'Elite Support',
      icon: Crown,
      gradient: 'from-purple-500 to-purple-700',
      bgGradient: 'from-purple-50 to-purple-100',
      description: '24/7 white-glove support with dedicated success managers',
      timeline: 'Always on',
      outcome: '< 15 minute response time'
    },
    {
      id: 'training',
      name: 'Mastery Programs',
      icon: Target,
      gradient: 'from-orange-500 to-orange-700',
      bgGradient: 'from-orange-50 to-orange-100',
      description: 'Transform your team into platform experts with advanced training',
      timeline: '1-4 weeks',
      outcome: '95% user adoption rate'
    }
  ];

  const implementationPlans = [
    {
      id: 'express',
      name: 'Express Launch',
      timeline: '2 weeks',
      price: '$15,000',
      description: 'Perfect for single-location operations',
      gradient: 'from-gray-500 to-gray-700',
      features: ['Basic setup', 'Core integration', 'Standard training', 'Email support'],
      popular: false
    },
    {
      id: 'accelerated',
      name: 'Accelerated Deployment',
      timeline: '4 weeks',
      price: '$35,000',
      description: 'Ideal for multi-location healthcare networks',
      gradient: 'from-blue-500 to-blue-700',
      features: ['Advanced setup', 'Full ERP integration', 'Comprehensive training', 'Priority support', 'Custom workflows'],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise Transformation',
      timeline: '6 weeks',
      price: 'Custom',
      description: 'Complete digital transformation for large organizations',
      gradient: 'from-purple-500 to-purple-700',
      features: ['White-glove service', 'Custom integrations', 'Executive training', 'Dedicated team', 'Success guarantee'],
      popular: false
    }
  ];

  const successMetrics = [
    { metric: '95%', label: 'Client Satisfaction', icon: Star, gradient: 'from-yellow-500 to-orange-500' },
    { metric: '2 weeks', label: 'Average Go-Live', icon: Timer, gradient: 'from-blue-500 to-blue-700' },
    { metric: '40%', label: 'Efficiency Gain', icon: TrendingUp, gradient: 'from-emerald-500 to-green-600' },
    { metric: '24/7', label: 'Support Coverage', icon: Shield, gradient: 'from-purple-500 to-purple-700' }
  ];

  const supportTiers = [
    {
      level: 'Essential',
      response: '4 hours',
      channels: ['Email', 'Portal'],
      gradient: 'from-gray-500 to-gray-700',
      features: ['Business hours support', 'Knowledge base access', 'Community forums']
    },
    {
      level: 'Priority',
      response: '1 hour',
      channels: ['Phone', 'Email', 'Chat'],
      gradient: 'from-blue-500 to-blue-700',
      features: ['24/7 support', 'Phone support', 'Priority escalation', 'Health checks']
    },
    {
      level: 'Elite',
      response: '15 minutes',
      channels: ['Dedicated line', 'Slack', 'Video'],
      gradient: 'from-purple-500 to-purple-700',
      features: ['Named support engineer', 'Proactive monitoring', 'Custom SLAs', 'Executive escalation']
    }
  ];

  const outcomes = [
    {
      title: 'Revenue Growth',
      description: 'Organizations see average 25% revenue increase within 6 months',
      icon: TrendingUp,
      gradient: 'from-emerald-500 to-green-600',
      stats: [
        { label: 'Order volume increase', value: '45%' },
        { label: 'Customer retention', value: '92%' },
        { label: 'New market expansion', value: '3x faster' }
      ]
    },
    {
      title: 'Operational Excellence',
      description: 'Streamlined processes that eliminate waste and reduce costs',
      icon: Target,
      gradient: 'from-blue-500 to-blue-700',
      stats: [
        { label: 'Process automation', value: '80%' },
        { label: 'Error reduction', value: '95%' },
        { label: 'Time savings', value: '60%' }
      ]
    },
    {
      title: 'Customer Satisfaction',
      description: 'Deliver exceptional experiences that build lasting relationships',
      icon: Award,
      gradient: 'from-orange-500 to-orange-700',
      stats: [
        { label: 'Customer satisfaction', value: '98%' },
        { label: 'Response time', value: '< 2 min' },
        { label: 'Issue resolution', value: '99.5%' }
      ]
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
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">About</Link>
            <Link to="/products" className="text-gray-700 hover:text-blue-600 transition-all duration-300 font-medium text-sm tracking-wide hover:border-b-2 hover:border-blue-600 hover:pb-1">Products</Link>
            <Link to="/services" className="text-blue-600 font-semibold text-sm tracking-wide border-b-2 border-blue-600 pb-1">Services</Link>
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
      <section className="relative bg-gradient-to-r from-blue-200 via-gray-100 to-orange-200 min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-32 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-32 left-16 w-56 h-56 bg-white/5 rounded-full blur-3xl animate-bounce" style={{animationDuration: '4s'}}></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center bg-gradient-to-r from-emerald-100 to-green-200 px-4 py-2 rounded-full text-green-700 font-medium text-sm mb-6">
              <Award className="w-4 h-4 mr-2" />
              99.7% Customer Success Rate
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6">
              Success
              <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent"> Guaranteed</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed mb-8">
              We don't just implement software – we transform organizations. 
              Our outcome-driven approach ensures you achieve measurable results, fast.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold">
                View Success Stories
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-10 py-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 font-semibold">
                Custom Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-16 bg-gradient-to-r from-orange-50 via-white to-blue-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {successMetrics.map((metric, index) => (
              <div key={index} className="text-center group">
                <div className={`w-16 h-16 bg-gradient-to-br ${metric.gradient} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-all duration-300 shadow-lg`}>
                  <metric.icon className="w-8 h-8 text-white" />
                </div>
                <div className={`text-3xl lg:text-4xl font-bold bg-gradient-to-r ${metric.gradient} bg-clip-text text-transparent mb-2`}>
                  {metric.metric}
                </div>
                <p className="text-gray-600 font-medium">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="py-20 bg-gradient-to-r from-blue-50 via-gray-50 to-orange-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Choose Your Success Path</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Four specialized service tracks designed to accelerate your healthcare transformation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {serviceCategories.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveService(service.id)}
                className={`relative group ${
                  activeService === service.id ? 'scale-105' : 'hover:scale-102'
                } transition-all duration-300`}
              >
                <div className={`bg-gradient-to-br ${service.bgGradient} p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border-2 ${
                  activeService === service.id ? 'border-blue-500' : 'border-transparent'
                }`}>
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.name}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <div className="space-y-2">
                    <div className={`text-sm font-semibold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent`}>
                      Timeline: {service.timeline}
                    </div>
                    <div className="text-xs text-gray-500">{service.outcome}</div>
                  </div>
                  {activeService === service.id && (
                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} rounded-b-3xl`}></div>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Implementation Plans */}
          {activeService === 'implementation' && (
            <div className="bg-white rounded-3xl shadow-xl p-8 animate-fade-in">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Implementation Plans</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {implementationPlans.map((plan) => (
                  <div key={plan.id} className={`relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 ${plan.popular ? 'ring-2 ring-blue-500 scale-105' : ''}`}>
                    {plan.popular && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-1 rounded-full text-sm font-semibold">
                          Most Popular
                        </span>
                      </div>
                    )}
                    <div className="p-6">
                      <div className={`w-12 h-12 bg-gradient-to-br ${plan.gradient} rounded-xl flex items-center justify-center mb-4`}>
                        <Rocket className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h4>
                      <p className="text-gray-600 text-sm mb-4">{plan.description}</p>
                      <div className="mb-4">
                        <div className="text-2xl font-bold text-gray-900">{plan.price}</div>
                        <div className="text-sm text-gray-500">{plan.timeline} delivery</div>
                      </div>
                      <ul className="space-y-2 mb-6">
                        {plan.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <button className={`w-full bg-gradient-to-r ${plan.gradient} text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300`}>
                        {plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Support Tiers */}
          {activeService === 'support' && (
            <div className="bg-white rounded-3xl shadow-xl p-8 animate-fade-in">
              <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">Support Tiers</h3>
              <div className="grid md:grid-cols-3 gap-8">
                {supportTiers.map((tier, index) => (
                  <div key={index} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
                    <div className={`w-12 h-12 bg-gradient-to-br ${tier.gradient} rounded-xl flex items-center justify-center mb-4`}>
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">{tier.level}</h4>
                    <div className={`text-2xl font-bold bg-gradient-to-r ${tier.gradient} bg-clip-text text-transparent mb-4`}>
                      {tier.response}
                    </div>
                    <div className="mb-4">
                      <div className="text-sm text-gray-600 mb-2">Available channels:</div>
                      <div className="flex flex-wrap gap-1">
                        {tier.channels.map((channel, idx) => (
                          <span key={idx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                            {channel}
                          </span>
                        ))}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Outcomes Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Proven Outcomes</h2>
            <p className="text-xl text-gray-600">
              Real results that drive business transformation
            </p>
          </div>

          <div className="space-y-12">
            {outcomes.map((outcome, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className={`w-16 h-16 bg-gradient-to-br ${outcome.gradient} rounded-2xl flex items-center justify-center mb-6`}>
                    <outcome.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">{outcome.title}</h3>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">{outcome.description}</p>
                  <div className="space-y-4">
                    {outcome.stats.map((stat, statIndex) => (
                      <div key={statIndex} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <span className="text-gray-700 font-medium">{stat.label}</span>
                        <span className={`text-2xl font-bold bg-gradient-to-r ${outcome.gradient} bg-clip-text text-transparent`}>
                          {stat.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div className={`bg-gradient-to-br ${outcome.gradient.replace('500', '100').replace('600', '200')} rounded-3xl p-8 shadow-xl`}>
                    <div className="bg-white rounded-2xl p-6 shadow-lg">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className={`w-6 h-6 bg-gradient-to-br ${outcome.gradient} rounded`}></div>
                            <span className="font-semibold">{outcome.title} Dashboard</span>
                          </div>
                          <div className="text-sm text-gray-500">Live Data</div>
                        </div>
                        <div className="space-y-3">
                          {outcome.stats.map((stat, statIndex) => (
                            <div key={statIndex} className="flex items-center justify-between">
                              <span className="text-sm text-gray-600">{stat.label}</span>
                              <div className={`h-2 bg-gradient-to-r ${outcome.gradient} rounded-full`} style={{width: `${Math.random() * 40 + 60}%`}}></div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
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
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Ready to Accelerate Success?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-3xl mx-auto">
            Join industry leaders who trust GoApace to deliver exceptional results. 
            Your transformation starts with a single conversation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-10 py-4 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 font-semibold inline-flex items-center justify-center">
              Start Your Journey
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
            <a href="tel:+1234567890" className="border-2 border-blue-600 text-blue-600 px-10 py-4 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 font-semibold">
              Speak with Expert
            </a>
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

export default ServicesPage;
