import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const features = [
  {
    title: "AI",
    description: "Generate page layouts and advanced components in seconds with AI, so you can skip the blank canvas and start designing with confidence.",
    image: "https://framerusercontent.com/images/ZilMOyVNFhcvNyS9pG0hfM0Dv0.jpg",
    href: "#"
  },
  {
    title: "Design",
    description: "Craft responsive layouts and bring them to life with smooth effects, interactions, and animations. Build exactly what you imagine, visually.",
    image: "https://framerusercontent.com/images/AyPzyMylJEo92lHDAr0UVgNN0.jpg",
    href: "#"
  },
  {
    title: "CMS",
    description: "Manage and update your content effortlessly with a built-in CMS. Keep your site fresh without touching code.",
    image: "https://framerusercontent.com/images/WB79UA8D6HufwUmuGE9WE1kIvD0.jpg",
    href: "#"
  },
  {
    title: "Collaborate",
    description: "Whether you are collaborating on the canvas or editing copy directly on the page, updates are seamless and handoff-free.",
    image: "https://framerusercontent.com/images/w6D0Go6oSPqwIy3aBNxBEnvA8.png",
    href: "#"
  }
]

export default function Features() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold mb-16"
      >
        Create, collaborate,<br />and go live
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <FeatureCard key={feature.title} feature={feature} index={index} />
        ))}
      </div>
    </section>
  )
}

function FeatureCard({ feature, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative rounded-3xl overflow-hidden bg-surface border border-border-color hover:border-white/20 transition-all duration-500"
    >
      <div className="relative h-64 md:h-80 overflow-hidden">
        <motion.img
          src={feature.image}
          alt={feature.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-xs font-medium uppercase tracking-wider text-white/40">
            {feature.title}
          </span>
        </div>
        <p className="text-foreground-muted text-sm md:text-base mb-4 leading-relaxed">
          {feature.description}
        </p>
        <a 
          href={feature.href}
          className="inline-flex items-center gap-2 text-white text-sm font-medium hover:gap-3 transition-all"
        >
          Learn more <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </motion.div>
  )
}
