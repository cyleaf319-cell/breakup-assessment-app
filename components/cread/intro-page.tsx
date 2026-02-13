"use client"

import { motion } from "framer-motion"
import { Heart, ArrowRight, Shield, Brain, Eye, Compass, Layers } from "lucide-react"

interface IntroPageProps {
  onStart: () => void
}

const dimensions = [
  { icon: Shield, label: "Core", desc: "关系底色", color: "text-[#A3B18A]" },
  { icon: Brain, label: "Reason", desc: "分手诱因", color: "text-[#7D8F69]" },
  { icon: Eye, label: "Existing", desc: "现状动态", color: "text-[#A3B18A]" },
  { icon: Compass, label: "Awareness", desc: "自我觉察", color: "text-[#7D8F69]" },
  { icon: Layers, label: "Downstream", desc: "未来预期", color: "text-[#A3B18A]" },
]

export function IntroPage({ onStart }: IntroPageProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-lg text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
          className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#A3B18A]/15"
        >
          <Heart className="h-10 w-10 text-[#A3B18A]" strokeWidth={1.5} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-3 font-serif text-3xl font-semibold tracking-tight text-foreground md:text-4xl"
        >
          C-R-E-A-D
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-2 font-serif text-lg text-muted-foreground"
        >
          失恋 / 复合理性评估系统
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mx-auto mb-10 max-w-sm text-sm leading-relaxed text-muted-foreground"
        >
          基于心理学的五维度评估模型，帮助你在情感迷雾中找到理性的锚点。60 道专业测评题，约需 10-15 分钟。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-12 grid grid-cols-5 gap-2"
        >
          {dimensions.map((dim, i) => (
            <motion.div
              key={dim.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 + i * 0.1 }}
              className="flex flex-col items-center gap-1.5 rounded-xl border border-border/60 bg-card p-3"
            >
              <dim.icon className={`h-5 w-5 ${dim.color}`} strokeWidth={1.5} />
              <span className="text-xs font-medium text-foreground">{dim.label}</span>
              <span className="text-[10px] text-muted-foreground">{dim.desc}</span>
            </motion.div>
          ))}
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onStart}
          className="group inline-flex items-center gap-2 rounded-full bg-[#A3B18A] px-8 py-3.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#8FA176] hover:shadow-md"
        >
          开始评估
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </motion.button>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7 }}
          className="mt-6 text-xs text-muted-foreground/70"
        >
          所有数据仅保存在你的浏览器中，不会被上传
        </motion.p>
      </motion.div>
    </div>
  )
}
