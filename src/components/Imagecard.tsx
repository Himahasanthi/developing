// src/components/ImageCard.tsx
import Image from 'next/image'
import { motion } from 'framer-motion'
import { fadeUp } from './anim'

export default function ImageCard({ src, alt, title, subtitle }:{
  src:string; alt:string; title:string; subtitle?:string
}){
  return (
    <motion.article variants={fadeUp} className="overflow-hidden rounded-xl border border-white/10">
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill className="object-cover"/>
      </div>
      <div className="p-5">
        <div className="font-medium">{title}</div>
        {subtitle && <p className="text-sm opacity-80 mt-1">{subtitle}</p>}
      </div>
    </motion.article>
  )
}
