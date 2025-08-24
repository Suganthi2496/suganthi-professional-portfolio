'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import { 
  Code, 
  Database, 
  Cloud, 
  Smartphone, 
  Brain, 
  Palette,
  Server,
  Globe
} from 'lucide-react'

const skillCategories = [
  {
    id: 'frontend',
    name: 'Frontend',
    icon: Code,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'React/Next.js', level: 95, description: 'Expert in modern React ecosystem with hooks, context, and performance optimization' },
      { name: 'TypeScript', level: 90, description: 'Strong typing for scalable applications with advanced type patterns' },
      { name: 'Tailwind CSS', level: 92, description: 'Utility-first CSS framework for rapid UI development' },
      { name: 'JavaScript ES6+', level: 94, description: 'Modern JavaScript with async/await, modules, and advanced patterns' },
      { name: 'HTML5/CSS3', level: 96, description: 'Semantic markup and modern CSS features including Grid and Flexbox' },
      { name: 'Vue.js', level: 80, description: 'Progressive framework for building user interfaces' }
    ]
  },
  {
    id: 'backend',
    name: 'Backend',
    icon: Server,
    color: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Node.js', level: 90, description: 'Server-side JavaScript with Express, Koa, and microservices architecture' },
      { name: 'Python', level: 88, description: 'Django, Flask, FastAPI for web development and data processing' },
      { name: 'PostgreSQL', level: 85, description: 'Advanced SQL, query optimization, and database design' },
      { name: 'MongoDB', level: 82, description: 'NoSQL database design and aggregation pipelines' },
      { name: 'Redis', level: 78, description: 'Caching strategies and session management' },
      { name: 'GraphQL', level: 80, description: 'API design with Apollo Server and efficient data fetching' }
    ]
  },
  {
    id: 'cloud',
    name: 'Cloud & DevOps',
    icon: Cloud,
    color: 'from-purple-500 to-violet-500',
    skills: [
      { name: 'AWS', level: 85, description: 'EC2, S3, Lambda, RDS, and serverless architectures' },
      { name: 'Docker', level: 88, description: 'Containerization and orchestration with Docker Compose' },
      { name: 'Kubernetes', level: 75, description: 'Container orchestration and microservices deployment' },
      { name: 'CI/CD', level: 82, description: 'GitHub Actions, Jenkins, and automated deployment pipelines' },
      { name: 'Vercel/Netlify', level: 90, description: 'Modern deployment platforms for frontend applications' },
      { name: 'Firebase', level: 80, description: 'Real-time databases, authentication, and hosting' }
    ]
  },
  {
    id: 'ai',
    name: 'AI/ML',
    icon: Brain,
    color: 'from-pink-500 to-rose-500',
    skills: [
      { name: 'TensorFlow', level: 78, description: 'Deep learning models and neural network architectures' },
      { name: 'PyTorch', level: 75, description: 'Research-oriented deep learning framework' },
      { name: 'OpenAI API', level: 85, description: 'GPT integration and prompt engineering' },
      { name: 'Scikit-learn', level: 80, description: 'Machine learning algorithms and data preprocessing' },
      { name: 'Pandas/NumPy', level: 88, description: 'Data manipulation and numerical computing' },
      { name: 'Langchain', level: 82, description: 'Building applications with large language models' }
    ]
  },
  {
    id: 'mobile',
    name: 'Mobile',
    icon: Smartphone,
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'React Native', level: 85, description: 'Cross-platform mobile development with native performance' },
      { name: 'Flutter', level: 70, description: 'Google\'s UI toolkit for mobile, web, and desktop' },
      { name: 'iOS Development', level: 65, description: 'Native iOS apps with Swift and SwiftUI' },
      { name: 'Android Development', level: 68, description: 'Native Android apps with Kotlin and Jetpack Compose' },
      { name: 'PWA', level: 88, description: 'Progressive Web Apps with offline capabilities' },
      { name: 'Expo', level: 82, description: 'React Native development platform and tools' }
    ]
  },
  {
    id: 'design',
    name: 'Design & UX',
    icon: Palette,
    color: 'from-indigo-500 to-blue-500',
    skills: [
      { name: 'Figma', level: 85, description: 'UI/UX design and prototyping with design systems' },
      { name: 'Adobe Creative Suite', level: 75, description: 'Photoshop, Illustrator for graphic design' },
      { name: 'User Research', level: 80, description: 'User interviews, usability testing, and personas' },
      { name: 'Wireframing', level: 88, description: 'Low and high-fidelity wireframes and mockups' },
      { name: 'Design Systems', level: 82, description: 'Component libraries and design tokens' },
      { name: 'Accessibility', level: 85, description: 'WCAG compliance and inclusive design practices' }
    ]
  }
]

export function SkillsSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })
  
  const [activeCategory, setActiveCategory] = useState('frontend')
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  const activeSkills = skillCategories.find(cat => cat.id === activeCategory)?.skills || []

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Category Selector */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="space-y-3">
              {skillCategories.map((category, index) => (
                <motion.button
                  key={category.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  onClick={() => setActiveCategory(category.id)}
                  className={`w-full flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-white dark:bg-slate-800 shadow-lg border-2 border-primary-500'
                      : 'bg-white/50 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border-2 border-transparent'
                  }`}
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color}`}>
                    <category.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {category.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Skills Display */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-600/50">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                {activeSkills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative"
                    onMouseEnter={() => setHoveredSkill(skill.name)}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-semibold text-gray-900 dark:text-white">
                        {skill.name}
                      </h4>
                      <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                        className={`h-2 rounded-full bg-gradient-to-r ${
                          skillCategories.find(cat => cat.id === activeCategory)?.color
                        }`}
                      />
                    </div>
                    
                    {/* Description */}
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={
                        hoveredSkill === skill.name
                          ? { opacity: 1, height: 'auto' }
                          : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.3 }}
                      className="text-sm text-gray-600 dark:text-gray-400 overflow-hidden"
                    >
                      {skill.description}
                    </motion.p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 dark:border-gray-600/50">
            <Globe className="w-12 h-12 text-primary-600 dark:text-primary-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Always Learning
            </h3>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Technology evolves rapidly, and so do I. I&apos;m constantly exploring new frameworks, 
              tools, and methodologies to stay at the forefront of web development and AI innovation. 
              Currently diving deep into Web3 technologies and advanced AI model fine-tuning.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
