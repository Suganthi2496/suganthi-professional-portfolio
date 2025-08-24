'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { 
  Brain, 
  MessageSquare, 
  Image, 
  BarChart3, 
  Zap, 
  Eye,
  TrendingUp,
  Cpu,
  ExternalLink,
  Github,
  Play
} from 'lucide-react'

const aiProjects = [
  {
    id: 1,
    title: 'AI-Powered Content Generator',
    description: 'Advanced content generation platform using GPT-4 and custom fine-tuned models for creating marketing copy, blog posts, and social media content.',
    icon: MessageSquare,
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=500&fit=crop',
    technologies: ['OpenAI GPT-4', 'Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis'],
    features: [
      'Multi-language content generation',
      'Brand voice customization',
      'SEO optimization',
      'Batch processing',
      'API integration'
    ],
    metrics: {
      accuracy: '94%',
      speed: '2.3s avg',
      users: '10K+',
      satisfaction: '4.8/5'
    },
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    category: 'NLP',
    status: 'Production',
    impact: 'Reduced content creation time by 80% for marketing teams'
  },
  {
    id: 2,
    title: 'Computer Vision Analytics',
    description: 'Real-time image and video analysis system for retail analytics, crowd monitoring, and quality control using advanced computer vision models.',
    icon: Eye,
    image: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800&h=500&fit=crop',
    technologies: ['TensorFlow', 'OpenCV', 'Python', 'Docker', 'Kubernetes', 'WebRTC'],
    features: [
      'Real-time object detection',
      'Facial recognition',
      'Crowd density analysis',
      'Quality inspection',
      'Anomaly detection'
    ],
    metrics: {
      accuracy: '97%',
      speed: '30 FPS',
      users: '5K+',
      satisfaction: '4.9/5'
    },
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    category: 'Computer Vision',
    status: 'Production',
    impact: 'Improved quality control accuracy by 40% in manufacturing'
  },
  {
    id: 3,
    title: 'Predictive Analytics Engine',
    description: 'Machine learning platform for business forecasting, customer behavior prediction, and market trend analysis with interactive dashboards.',
    icon: TrendingUp,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    technologies: ['Scikit-learn', 'XGBoost', 'Pandas', 'D3.js', 'Flask', 'PostgreSQL'],
    features: [
      'Time series forecasting',
      'Customer segmentation',
      'Churn prediction',
      'Market analysis',
      'Interactive visualizations'
    ],
    metrics: {
      accuracy: '91%',
      speed: '1.5s avg',
      users: '2K+',
      satisfaction: '4.7/5'
    },
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    category: 'Machine Learning',
    status: 'Production',
    impact: 'Increased revenue forecasting accuracy by 35%'
  },
  {
    id: 4,
    title: 'Intelligent Chatbot Framework',
    description: 'Multi-modal AI chatbot with voice recognition, sentiment analysis, and contextual understanding for customer service automation.',
    icon: Brain,
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=500&fit=crop',
    technologies: ['Langchain', 'OpenAI', 'Whisper', 'React', 'Node.js', 'MongoDB'],
    features: [
      'Natural language understanding',
      'Voice interaction',
      'Sentiment analysis',
      'Multi-language support',
      'Context awareness'
    ],
    metrics: {
      accuracy: '89%',
      speed: '800ms avg',
      users: '15K+',
      satisfaction: '4.6/5'
    },
    demoUrl: 'https://demo.example.com',
    githubUrl: 'https://github.com/example',
    category: 'Conversational AI',
    status: 'Beta',
    impact: 'Reduced customer service response time by 70%'
  }
]

const aiCapabilities = [
  {
    icon: Brain,
    title: 'Natural Language Processing',
    description: 'Advanced text analysis, generation, and understanding using state-of-the-art language models.',
    projects: 8
  },
  {
    icon: Eye,
    title: 'Computer Vision',
    description: 'Image and video analysis, object detection, and visual recognition systems.',
    projects: 6
  },
  {
    icon: BarChart3,
    title: 'Predictive Analytics',
    description: 'Machine learning models for forecasting, classification, and pattern recognition.',
    projects: 10
  },
  {
    icon: Cpu,
    title: 'Deep Learning',
    description: 'Neural networks and deep learning architectures for complex problem solving.',
    projects: 5
  }
]

export function AIProjectsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  
  const [selectedProject, setSelectedProject] = useState<typeof aiProjects[0] | null>(null)
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <section id="ai-projects" className="py-20 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-cyan-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-semibold mb-4">
            <Brain className="w-4 h-4" />
            <span>AI & Machine Learning</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            AI-Powered <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Leveraging cutting-edge AI technologies to solve complex problems and create intelligent applications
          </p>
        </motion.div>

        {/* AI Capabilities Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {aiCapabilities.map((capability, index) => (
            <motion.div
              key={capability.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
              className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-xl p-6 border border-gray-200/50 dark:border-gray-600/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center mb-4">
                <capability.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {capability.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                {capability.description}
              </p>
              <div className="flex items-center text-sm text-purple-600 dark:text-purple-400">
                <span className="font-semibold">{capability.projects} projects</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured AI Projects */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          {aiProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
              className="group bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-purple-600 text-white rounded-full text-xs font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    project.status === 'Production' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                  }`}>
                    {project.status}
                  </span>
                </div>

                {/* Overlay Actions */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex space-x-3">
                    <button className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors">
                      <Play size={20} />
                    </button>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                    <project.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {project.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                    <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
                      {project.metrics.accuracy}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Accuracy</div>
                  </div>
                  <div className="text-center p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
                    <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {project.metrics.users}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Users</div>
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded text-xs font-medium">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>

                {/* Impact */}
                <div className="p-3 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Zap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">Impact:</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {project.impact}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white">
            <Brain className="w-16 h-16 mx-auto mb-4 opacity-80" />
            <h3 className="text-2xl font-bold mb-4">
              Ready to Build Something Intelligent?
            </h3>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Let&apos;s discuss how AI can transform your business. From concept to deployment, 
              I&apos;ll help you leverage the power of artificial intelligence.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center px-8 py-4 bg-white text-purple-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Your AI Project
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
