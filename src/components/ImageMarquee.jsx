import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const heroImages = [
  { src: "https://framerusercontent.com/images/8VfS5zuMmDchIpaCf767I8rX7Y.jpg", height: "h-64 md:h-80" },
  { src: "https://framerusercontent.com/images/KCk7nP2M4mP1QclNxHPIrT1FvcA.jpg", height: "h-64 md:h-80" },
  { src: "https://framerusercontent.com/images/6SXUv7jMAEkw8PabtmC6TXNIiM.jpg", height: "h-64 md:h-80" },
  { src: "https://framerusercontent.com/images/PruQlxKuftAZHgOh7hJT3jaUbs.jpg", height: "h-48 md:h-64" },
  { src: "https://framerusercontent.com/images/d4YjsL7yalSYZREJ1IdNPmw.jpg", height: "h-56 md:h-72" },
  { src: "https://framerusercontent.com/images/W1Q88PlQfYXaGug9EBkmai9By4.jpg", height: "h-64 md:h-80" },
  { src: "https://framerusercontent.com/images/uS0nUv30GToaflDaraI9qVUIwU.png", height: "h-48 md:h-56" },
  { src: "https://framerusercontent.com/images/gmhdX4XPuJvQqId9jDmFHb7cFE.jpg", height: "h-56 md:h-64" },
  { src: "https://framerusercontent.com/images/4pTVxnxo0Bvii8xP7hCmmozqx7s.jpg", height: "h-60 md:h-72" },
]

export default function ImageMarquee() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })
  
  const x1 = useTransform(scrollYProgress, [0, 1], [0, -100])
  const x2 = useTransform(scrollYProgress, [0, 1], [-100, 0])

  const row1 = [...heroImages.slice(0, 5), ...heroImages.slice(0, 5)]
  const row2 = [...heroImages.slice(3, 8), ...heroImages.slice(3, 8)]
  const row3 = [...heroImages.slice(1, 6), ...heroImages.slice(1, 6)]

  return (
    <section ref={containerRef} className="py-16 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.a 
          href="#"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <span>Meet our customers</span>
          <span>?</span>
        </motion.a>
      </div>

      <motion.div style={{ x: x1 }} className="flex gap-4 mb-4 overflow-visible">
        {row1.map((img, i) => (
          <MarqueeImage key={i} src={img.src} height={img.height} />
        ))}
      </motion.div>

      <motion.div style={{ x: x2 }} className="flex gap-4 mb-4 overflow-visible">
        {row2.map((img, i) => (
          <MarqueeImage key={i} src={img.src} height={img.height} />
        ))}
      </motion.div>

      <motion.div style={{ x: x1 }} className="flex gap-4 overflow-visible">
        {row3.map((img, i) => (
          <MarqueeImage key={i} src={img.src} height={img.height} />
        ))}
      </motion.div>
    </section>
  )
}

function MarqueeImage({ src, height }) {
  return (
    <motion.div 
      className={`relative ${height} flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer group`}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
    >
      <img 
        src={src} 
        alt="Website showcase" 
        className="h-full w-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  )
}
