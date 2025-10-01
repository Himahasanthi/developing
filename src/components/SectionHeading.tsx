// src/components/SectionHeading.tsx
import { motion } from 'framer-motion'
import { fadeUp } from './anim'

export default function SectionHeading({ title, kicker, desc }:{
  title: string; kicker?: string; desc?: string
}) {
  return (
    <div className="max-w-3xl">
      {kicker && <motion.div variants={fadeUp} className="text-brand-400 text-sm tracking-wide">{kicker}</motion.div>}
      <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-semibold leading-tight mt-1">
        {title}
      </motion.h2>
      {desc && <motion.p variants={fadeUp} className="opacity-80 mt-3">{desc}</motion.p>}
    </div>
  )
}
