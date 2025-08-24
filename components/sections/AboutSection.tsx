'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Coffee, Clock, Target, Lightbulb } from 'lucide-react'

const stats = [
  { icon: Award, label: 'Projects Completed', value: '50+' },
  { icon: Users, label: 'Happy Clients', value: '30+' },
  { icon: Coffee, label: 'Cups of Coffee', value: '1000+' },
  { icon: Clock, label: 'Years Experience', value: '5+' },
]

const highlights = [
  {
    icon: Target,
    title: 'Problem Solver',
    description: 'I thrive on turning complex challenges into elegant, scalable solutions that drive real business value.'
  },
  {
    icon: Lightbulb,
    title: 'Innovation Focused',
    description: 'Always exploring cutting-edge technologies, especially AI/ML, to create next-generation applications.'
  },
  {
    icon: Users,
    title: 'Client-Centric',
    description: 'Building long-term partnerships through transparent communication and exceptional service delivery.'
  }
]

export function AboutSection() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="py-20 bg-white/50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Passionate about creating digital experiences that make a difference
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image and Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Profile Image */}
            <div className="relative">
              <div className="w-80 h-80 mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl rotate-6"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl -rotate-6"></div>
                <div className="relative w-full h-full bg-gray-300 dark:bg-gray-700 rounded-2xl overflow-hidden">
                  {/* Placeholder for profile image */}
                  <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center">
                    <span className="text-6xl font-bold text-white">S</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  className="text-center p-6 bg-white/70 dark:bg-slate-700/70 backdrop-blur-sm rounded-xl border border-gray-200/50 dark:border-gray-600/50"
                >
                  <stat.icon className="w-8 h-8 text-primary-600 dark:text-primary-400 mx-auto mb-3" />
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Main Description */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Full Stack Developer & AI Enthusiast
              </h3>
              
              <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
                <p>
                  With over 5 years of experience in full-stack development, I specialize in creating 
                  robust, scalable applications that leverage the latest technologies. My journey began 
                  with traditional web development, but I&apos;ve evolved to embrace the AI revolution, 
                  integrating machine learning and artificial intelligence into modern web solutions.
                </p>
                
                <p>
                  I&apos;m passionate about the intersection of technology and human experience. Whether it&apos;s 
                  building responsive React applications, designing RESTful APIs, or implementing AI-powered 
                  features, I focus on creating solutions that are not just technically sound, but also 
                  intuitive and impactful.
                </p>
                
                <p>
                  As a freelancer, I&apos;ve had the privilege of working with diverse clients, from startups 
                  to established businesses, helping them transform their ideas into digital realities. 
                  I believe in transparent communication, agile development, and delivering results that 
                  exceed expectations.
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-6">
              <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                What Sets Me Apart
              </h4>
              
              <div className="space-y-4">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={highlight.title}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    className="flex items-start space-x-4 p-4 bg-white/50 dark:bg-slate-700/50 rounded-lg border border-gray-200/50 dark:border-gray-600/50"
                  >
                    <div className="flex-shrink-0">
                      <highlight.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {highlight.title}
                      </h5>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {highlight.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="pt-6"
            >
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Let&apos;s Work Together
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
