'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { 
  Code, 
  Smartphone, 
  Brain, 
  Cloud, 
  Palette, 
  Zap,
  CheckCircle,
  ArrowRight,
  Clock,
  Users,
  Target,
  Lightbulb
} from 'lucide-react'

const services = [
  {
    id: 'web-development',
    icon: Code,
    title: 'Full-Stack Web Development',
    description: 'End-to-end web application development using modern technologies like React, Next.js, Node.js, and cloud platforms.',
    features: [
      'Custom web applications',
      'E-commerce platforms',
      'Progressive Web Apps (PWA)',
      'API development & integration',
      'Database design & optimization',
      'Performance optimization'
    ],
    technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    pricing: {
      starting: '$5,000',
      timeline: '4-12 weeks',
      includes: 'Design, Development, Testing, Deployment'
    },
    popular: true
  },
  {
    id: 'mobile-development',
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Cross-platform mobile applications with native performance using React Native and Flutter frameworks.',
    features: [
      'iOS & Android apps',
      'Cross-platform development',
      'Native performance',
      'App store deployment',
      'Push notifications',
      'Offline functionality'
    ],
    technologies: ['React Native', 'Flutter', 'Firebase', 'Expo', 'Swift', 'Kotlin'],
    pricing: {
      starting: '$8,000',
      timeline: '6-16 weeks',
      includes: 'UI/UX Design, Development, Testing, Store Submission'
    },
    popular: false
  },
  {
    id: 'ai-solutions',
    icon: Brain,
    title: 'AI/ML Solutions',
    description: 'Intelligent applications powered by machine learning, natural language processing, and computer vision.',
    features: [
      'Custom AI models',
      'Chatbots & virtual assistants',
      'Computer vision systems',
      'Predictive analytics',
      'Natural language processing',
      'AI integration & consulting'
    ],
    technologies: ['TensorFlow', 'PyTorch', 'OpenAI API', 'Langchain', 'Python', 'Docker'],
    pricing: {
      starting: '$10,000',
      timeline: '8-20 weeks',
      includes: 'Model Development, Training, Integration, Deployment'
    },
    popular: true
  },
  {
    id: 'cloud-devops',
    icon: Cloud,
    title: 'Cloud & DevOps',
    description: 'Scalable cloud infrastructure, CI/CD pipelines, and DevOps practices for modern application deployment.',
    features: [
      'Cloud architecture design',
      'CI/CD pipeline setup',
      'Container orchestration',
      'Infrastructure as Code',
      'Monitoring & logging',
      'Security implementation'
    ],
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitHub Actions'],
    pricing: {
      starting: '$3,000',
      timeline: '2-8 weeks',
      includes: 'Setup, Configuration, Documentation, Training'
    },
    popular: false
  },
  {
    id: 'ui-ux-design',
    icon: Palette,
    title: 'UI/UX Design',
    description: 'User-centered design solutions that create intuitive and engaging digital experiences.',
    features: [
      'User research & personas',
      'Wireframing & prototyping',
      'Visual design systems',
      'Usability testing',
      'Responsive design',
      'Accessibility compliance'
    ],
    technologies: ['Figma', 'Adobe XD', 'Sketch', 'InVision', 'Principle', 'Framer'],
    pricing: {
      starting: '$2,500',
      timeline: '2-6 weeks',
      includes: 'Research, Design, Prototypes, Style Guide'
    },
    popular: false
  },
  {
    id: 'consulting',
    icon: Lightbulb,
    title: 'Technical Consulting',
    description: 'Strategic technology guidance, code reviews, architecture planning, and team mentoring.',
    features: [
      'Technology strategy',
      'Architecture review',
      'Code audits',
      'Team mentoring',
      'Performance optimization',
      'Best practices implementation'
    ],
    technologies: ['Various', 'Custom', 'Based on needs'],
    pricing: {
      starting: '$150/hour',
      timeline: 'Flexible',
      includes: 'Analysis, Recommendations, Documentation, Support'
    },
    popular: false
  }
]

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Planning',
    description: 'Understanding your requirements, goals, and constraints to create a detailed project roadmap.',
    icon: Target
  },
  {
    step: '02',
    title: 'Design & Architecture',
    description: 'Creating wireframes, mockups, and technical architecture that aligns with your vision.',
    icon: Palette
  },
  {
    step: '03',
    title: 'Development & Testing',
    description: 'Agile development with regular updates, thorough testing, and quality assurance.',
    icon: Code
  },
  {
    step: '04',
    title: 'Deployment & Support',
    description: 'Smooth deployment to production with ongoing support and maintenance options.',
    icon: Zap
  }
]

const whyChooseMe = [
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Efficient development process with regular milestones and timely delivery.'
  },
  {
    icon: Users,
    title: 'Client-Focused',
    description: 'Transparent communication and collaborative approach throughout the project.'
  },
  {
    icon: Target,
    title: 'Quality Assured',
    description: 'Rigorous testing and code review processes ensure high-quality deliverables.'
  },
  {
    icon: Zap,
    title: 'Modern Tech',
    description: 'Using cutting-edge technologies and best practices for future-proof solutions.'
  }
]

export function ServicesSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  
  const [selectedService, setSelectedService] = useState(services[0])

  return (
    <section id="services" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Freelance <span className="gradient-text">Services</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Comprehensive development services to bring your ideas to life with modern technologies and best practices
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className={`relative bg-white dark:bg-slate-800 rounded-2xl p-8 border-2 transition-all duration-300 cursor-pointer hover:shadow-xl ${
                service.popular 
                  ? 'border-primary-500 shadow-lg' 
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
              }`}
              onClick={() => setSelectedService(service)}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-purple-600 rounded-xl flex items-center justify-center">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {service.title}
                </h3>
              </div>

              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {service.description}
              </p>

              <div className="space-y-3 mb-6">
                {service.features.slice(0, 3).map((feature) => (
                  <div key={feature} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                  </div>
                ))}
                {service.features.length > 3 && (
                  <div className="text-sm text-primary-600 dark:text-primary-400 font-medium">
                    +{service.features.length - 3} more features
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">
                      {service.pricing.starting}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Starting from
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">
                      {service.pricing.timeline}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      Timeline
                    </div>
                  </div>
                </div>

                <button className="w-full bg-gradient-to-r from-primary-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              My Development Process
            </h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery from concept to deployment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="text-center"
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white dark:bg-slate-900 border-2 border-primary-500 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold text-primary-600 dark:text-primary-400">
                      {step.step}
                    </span>
                  </div>
                </div>
                <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {step.title}
                </h4>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Me */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-primary-50 to-purple-50 dark:from-primary-900/20 dark:to-purple-900/20 rounded-2xl p-8 mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Me?
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              What sets my freelance services apart from the competition
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseMe.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-md">
                  <reason.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                  {reason.title}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-primary-100 mb-6 max-w-2xl mx-auto">
              Let&apos;s discuss your requirements and create something amazing together. 
              Get a free consultation and project estimate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                Get Free Consultation
              </button>
              <button className="px-8 py-4 border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors">
                View Portfolio
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
