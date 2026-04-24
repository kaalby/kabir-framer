import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center">
            <svg className="h-8 w-auto text-white" viewBox="0 0 100 32" fill="currentColor">
              <path d="M0 0h33.33v10.67H13.33V32H0V0zm33.33 0h13.33v32H33.33V0zm13.34 10.67h16V0h-16v10.67zm0 21.33V10.67h16v10.66h-6.67v10.67H46.67zm19.99-32h13.33v32h-13.33V0zm13.34 0h13.33v10.67h-13.33V0zm0 21.33V10.67h13.33v10.66H80z"/>
            </svg>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <Dropdown title="Product" items={['AI', 'Design', 'Publish', 'CMS', 'Plugins']} />
            <Dropdown title="Resources" items={['Templates', 'Components', 'Experts', 'Blog']} />
            <Dropdown title="Company" items={['About', 'Careers', 'Security', 'Contact']} />
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm text-white/80 hover:text-white transition-colors">
              Log in
            </button>
            <button className="btn-primary text-sm py-2 px-4 rounded-full">
              Start for free
            </button>
          </div>

          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#" className="block text-white/80 hover:text-white">Product</a>
              <a href="#" className="block text-white/80 hover:text-white">Resources</a>
              <a href="#" className="block text-white/80 hover:text-white">Company</a>
              <hr className="border-white/10" />
              <button className="block w-full text-left text-white/80">Log in</button>
              <button className="btn-primary w-full text-center">Start for free</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

function Dropdown({ title, items }) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-1 text-sm text-white/80 hover:text-white transition-colors py-2">
        {title} <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
      </button>
      <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
        <div className="bg-surface border border-border-color rounded-lg p-2 min-w-[160px] shadow-xl shadow-black/50">
          {items.map((item) => (
            <a
              key={item}
              href="#"
              className="block px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded-md transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
