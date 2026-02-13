"use client"

import React from "react"

import { motion } from "framer-motion"
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"
import {
  RotateCcw,
  Sparkles,
  Quote,
  ChevronDown,
  ChevronRight,
  User,
  Scissors,
  GitBranch,
  Pill,
  PenLine,
  Send,
} from "lucide-react"
import {
  questions,
  dimensionWeights,
  dimensionShortLabels,
  dimensionDescriptions,
  dimensionInterpretations,
  type Dimension,
  type AnchorAnswer,
} from "@/lib/questions"
import { quotes } from "@/lib/quotes"
import {
  computeDimensionScores,
  computeTotalScore,
  detectPattern,
  detectAttachmentStyle,
  getGrade,
  gradeLabels,
  detectHealingType,
  generatePage1,
  generatePage2,
  generatePage3,
  generatePage4,
  generateFinalSummary,
} from "@/lib/scoring-engine"
import { useMemo, useState } from "react"

interface ResultPageProps {
  answers: Record<number, number>
  anchorAnswers: AnchorAnswer
  onRestart: () => void
}

// ===== Animated line-by-line text =====

function RevealText({
  text,
  delay = 0,
  className = "",
}: {
  text: string
  delay?: number
  className?: string
}) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
      className={className}
    >
      {text}
    </motion.p>
  )
}

function SectionDivider({ icon: Icon, label }: { icon: React.ComponentType<{ className?: string; strokeWidth?: number }>; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="my-10 flex flex-col items-center gap-3"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#A3B18A]/12">
        <Icon className="h-6 w-6 text-[#7D8F69]" strokeWidth={1.5} />
      </div>
      <div className="h-px w-16 bg-border" />
      <span className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
        {label}
      </span>
    </motion.div>
  )
}

// ===== Bar visual for rational vs emotional =====

function DualBar({
  label,
  value,
  color,
  delay,
}: {
  label: string
  value: number
  color: string
  delay: number
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 text-right text-xs text-muted-foreground">{label}</span>
      <div className="h-3 flex-1 overflow-hidden rounded-full bg-foreground/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ delay, duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
      <span className="w-10 text-xs font-medium text-foreground">{value}%</span>
    </div>
  )
}

// ===== Dimension mini cards =====

function DimensionMiniCard({
  dimension,
  score,
  index,
}: {
  dimension: Dimension
  score: number
  index: number
}) {
  const [expanded, setExpanded] = useState(false)
  const level =
    score >= 80 ? "high" : score >= 60 ? "medHigh" : score >= 40 ? "medium" : "low"
  const levelIndex =
    score >= 80 ? 0 : score >= 60 ? 1 : score >= 40 ? 2 : 3
  const colors = {
    high: { text: "text-[#588157]", bg: "bg-[#588157]/8", border: "border-[#588157]/20", bar: "bg-[#588157]" },
    medHigh: { text: "text-[#A3B18A]", bg: "bg-[#A3B18A]/10", border: "border-[#A3B18A]/25", bar: "bg-[#A3B18A]" },
    medium: { text: "text-[#DDA15E]", bg: "bg-[#DDA15E]/10", border: "border-[#DDA15E]/25", bar: "bg-[#DDA15E]" },
    low: { text: "text-[#BC6C56]", bg: "bg-[#BC6C56]/8", border: "border-[#BC6C56]/20", bar: "bg-[#BC6C56]" },
  }[level]

  const interp = dimensionInterpretations[dimension]
  const currentLevel = interp.levels[levelIndex]

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className={`rounded-xl border ${colors.border} ${colors.bg} overflow-hidden`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-3 p-4 text-left"
      >
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">
              {dimensionShortLabels[dimension]}
            </span>
            <span className={`text-xs font-semibold ${colors.text}`}>{score}</span>
            <span className="text-xs text-muted-foreground">
              {currentLevel.title}
            </span>
          </div>
          <div className="mt-1.5 h-1 w-full rounded-full bg-foreground/5">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${score}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.06, duration: 0.6 }}
              className={`h-full rounded-full ${colors.bar}`}
            />
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.25 }}
          className="border-t border-foreground/5 px-4 pb-4 pt-3"
        >
          <p className="mb-3 text-xs leading-relaxed text-muted-foreground">
            {interp.what}
          </p>
          <div className="rounded-lg bg-foreground/[0.03] p-3">
            <div className="mb-1.5 flex items-center gap-2">
              <span className={`text-xs font-semibold ${colors.text}`}>
                {currentLevel.title}
              </span>
              <span className="text-[10px] text-muted-foreground">
                ({currentLevel.range} 分)
              </span>
            </div>
            <p className="text-sm leading-relaxed text-foreground/80">
              {currentLevel.detail}
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

// ===== Main Component =====

export function ResultPage({ answers, anchorAnswers, onRestart }: ResultPageProps) {
  const dims: Dimension[] = ["core", "reason", "existing", "awareness", "downstream"]

  // Compute everything
  const scores = useMemo(() => computeDimensionScores(answers), [answers])
  const totalScore = useMemo(() => computeTotalScore(scores), [scores])
  const pattern = useMemo(() => detectPattern(scores, anchorAnswers), [scores, anchorAnswers])
  const attachment = useMemo(
    () => detectAttachmentStyle(scores, anchorAnswers),
    [scores, anchorAnswers],
  )
  const grade = useMemo(() => getGrade(totalScore), [totalScore])
  const healingType = useMemo(
    () => detectHealingType(scores, anchorAnswers, pattern),
    [scores, anchorAnswers, pattern],
  )

  const page1 = useMemo(() => generatePage1(scores, attachment), [scores, attachment])
  const page2 = useMemo(() => generatePage2(anchorAnswers, scores), [anchorAnswers, scores])
  const page3 = useMemo(
    () => generatePage3(scores, anchorAnswers, totalScore),
    [scores, anchorAnswers, totalScore],
  )
  const page4 = useMemo(() => generatePage4(healingType), [healingType])
  const finalSummary = useMemo(
    () => generateFinalSummary(totalScore, scores, pattern, anchorAnswers),
    [totalScore, scores, pattern, anchorAnswers],
  )

  const radarData = useMemo(
    () =>
      dims.map((dim) => ({
        dimension: dimensionShortLabels[dim],
        score: scores[dim],
        fullMark: 100,
      })),
    [scores],
  )

  // Path projection chart data
  const projectionData = useMemo(
    () =>
      page3.pathA.trajectory.map((a, i) => ({
        month: `${i + 1}月`,
        reconcile: a,
        letGo: page3.pathB.trajectory[i],
      })),
    [page3],
  )

  const gradeInfo = gradeLabels[grade]
  const quote = useMemo(() => quotes[Math.floor(Math.random() * quotes.length)], [])

  // Letter to future self
  const [letterText, setLetterText] = useState("")
  const [letterSaved, setLetterSaved] = useState(false)

  const handleSaveLetter = () => {
    if (letterText.trim()) {
      setLetterSaved(true)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center px-4 py-10 md:py-16">
      <div className="w-full max-w-2xl">
        {/* ===== Header & Score Overview ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 text-center"
        >
          <p className="mb-2 text-sm text-muted-foreground">评估完成</p>
          <h2 className="font-serif text-2xl font-semibold text-foreground md:text-3xl">
            你的 C-R-E-A-D 深度报告
          </h2>
        </motion.div>

        {/* Score + Grade */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6 rounded-2xl border border-border/60 bg-card p-6 text-center shadow-sm"
        >
          <div className="mb-1 text-sm text-muted-foreground">综合得分</div>
          <div className="mb-1 font-serif text-5xl font-bold text-foreground md:text-6xl">
            {totalScore}
          </div>
          <div className="mb-4 text-sm text-muted-foreground">/ 100</div>
          <div className="flex items-center justify-center gap-3">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold text-white"
              style={{ backgroundColor: gradeInfo.color }}
            >
              <Sparkles className="h-3.5 w-3.5" />
              {grade} 级 - {gradeInfo.label}
            </span>
          </div>
        </motion.div>

        {/* Radar + Dimension cards */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
        >
          <h3 className="mb-4 text-center text-sm font-medium text-foreground">
            五维度雷达图
          </h3>
          <div className="mx-auto h-64 w-full max-w-sm md:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} cx="50%" cy="50%" outerRadius="75%">
                <PolarGrid stroke="#e5e5e0" strokeWidth={0.5} />
                <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11, fill: "#6b7280" }} radius={120} />
                <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 9, fill: "#9ca3af" }} tickCount={5} />
                <Radar name="得分" dataKey="score" stroke="#A3B18A" fill="#A3B18A" fillOpacity={0.25} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            {dims.map((dim, i) => (
              <DimensionMiniCard key={dim} dimension={dim} score={scores[dim]} index={i} />
            ))}
          </div>
        </motion.div>

        {/* ============================== */}
        {/* PAGE 1: Psychological Portrait */}
        {/* ============================== */}
        <SectionDivider icon={User} label="Part 1 / 4" />

        <div className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <RevealText
            text={page1.title}
            className="mb-2 font-serif text-lg font-semibold text-foreground md:text-xl"
          />
          <RevealText
            text={page1.subtitle}
            delay={0.1}
            className="mb-5 text-sm text-muted-foreground"
          />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-5 rounded-xl bg-[#A3B18A]/8 p-5"
          >
            <p className="mb-2 font-serif text-base font-semibold text-foreground">
              {page1.attachmentTitle}
            </p>
            <p className="text-sm leading-relaxed text-foreground/80">
              {page1.attachmentDescription}
            </p>
          </motion.div>

          <RevealText
            text={page1.deepReason}
            delay={0.3}
            className="mb-6 text-sm leading-relaxed text-foreground/80"
          />

          {/* Rational vs Emotional bar */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="rounded-xl border border-border/40 p-4"
          >
            <p className="mb-3 text-xs font-medium text-muted-foreground">
              理性 vs 感性博弈图
            </p>
            <div className="flex flex-col gap-3">
              <DualBar label="理性力量" value={page1.rationalScore} color="#588157" delay={0.5} />
              <DualBar label="感性拉扯" value={page1.emotionalScore} color="#BC6C56" delay={0.6} />
            </div>
          </motion.div>
        </div>

        {/* ============================== */}
        {/* PAGE 2: Memory Filter Stripping */}
        {/* ============================== */}
        <SectionDivider icon={Scissors} label="Part 2 / 4" />

        <div className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <RevealText
            text={page2.title}
            className="mb-2 font-serif text-lg font-semibold text-foreground md:text-xl"
          />
          <RevealText
            text={page2.subtitle}
            delay={0.1}
            className="mb-5 text-sm text-muted-foreground"
          />

          {/* Pain tags */}
          {page2.painItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="mb-5 flex flex-wrap gap-2"
            >
              {page2.painItems.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-[#BC6C56]/10 px-3 py-1 text-xs font-medium text-[#BC6C56]"
                >
                  {item}
                </span>
              ))}
            </motion.div>
          )}

          <RevealText
            text={page2.confrontation}
            delay={0.2}
            className="mb-5 text-sm leading-relaxed text-foreground/80"
          />

          {page2.isTraumaBonding && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mb-5 rounded-xl border border-[#BC6C56]/20 bg-[#BC6C56]/5 p-4"
            >
              <p className="mb-1 text-xs font-semibold text-[#BC6C56]">
                创伤性联结警示
              </p>
              <p className="text-sm leading-relaxed text-foreground/80">
                你在经历严重伤害后仍然觉得"非 ta 不可"，这是创伤性联结（Trauma
                Bonding）的典型信号。这不是爱的深度，而是创伤的深度。你试图通过复合来证明自己"值得被爱"，但这是一条越走越深的消耗之路。
              </p>
            </motion.div>
          )}

          {/* Power balance */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.35 }}
            className="rounded-xl border border-border/40 p-4"
          >
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              权力平衡分析
            </p>
            <p className="text-sm leading-relaxed text-foreground/80">
              {page2.powerBalance}
            </p>
          </motion.div>
        </div>

        {/* ============================== */}
        {/* PAGE 3: Parallel Universe      */}
        {/* ============================== */}
        <SectionDivider icon={GitBranch} label="Part 3 / 4" />

        <div className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <RevealText
            text={page3.title}
            className="mb-2 font-serif text-lg font-semibold text-foreground md:text-xl"
          />
          <RevealText
            text={page3.subtitle}
            delay={0.1}
            className="mb-6 text-sm text-muted-foreground"
          />

          {/* Projection chart */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mb-6"
          >
            <p className="mb-3 text-center text-xs font-medium text-muted-foreground">
              关系幸福度走向预测（0-100）
            </p>
            <div className="h-56 w-full md:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={projectionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e0" />
                  <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9ca3af" }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "#9ca3af" }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#FDFBF7",
                      border: "1px solid #e5e5e0",
                      borderRadius: "12px",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Line
                    type="monotone"
                    dataKey="reconcile"
                    name="路径A: 复合"
                    stroke="#DDA15E"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="letGo"
                    name="路径B: 放手"
                    stroke="#588157"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Path A */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mb-4 rounded-xl bg-[#DDA15E]/8 p-5"
          >
            <p className="mb-1 text-xs font-semibold text-[#DDA15E]">
              路径 A: 选择复合
            </p>
            <p className="mb-2 font-serif text-sm font-semibold text-foreground">
              {page3.pathA.title}
            </p>
            <p className="text-sm leading-relaxed text-foreground/80">
              {page3.pathA.description}
            </p>
          </motion.div>

          {/* Path B */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="rounded-xl bg-[#588157]/8 p-5"
          >
            <p className="mb-1 text-xs font-semibold text-[#588157]">
              路径 B: 选择放手
            </p>
            <p className="mb-2 font-serif text-sm font-semibold text-foreground">
              {page3.pathB.title}
            </p>
            <p className="text-sm leading-relaxed text-foreground/80">
              {page3.pathB.description}
            </p>
          </motion.div>
        </div>

        {/* ============================== */}
        {/* PAGE 4: Healing Prescription    */}
        {/* ============================== */}
        <SectionDivider icon={Pill} label="Part 4 / 4" />

        <div className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm">
          <RevealText
            text="疗愈处方：为你定制的行动指南"
            className="mb-2 font-serif text-lg font-semibold text-foreground md:text-xl"
          />
          <RevealText
            text={`我们判定你属于「${page4.typeName}」--`}
            delay={0.1}
            className="mb-1 text-sm font-medium text-[#7D8F69]"
          />
          <RevealText
            text={page4.typeDescription}
            delay={0.15}
            className="mb-6 text-sm leading-relaxed text-foreground/80"
          />

          {/* 21-day plan */}
          <div className="mb-6">
            <p className="mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
              21 天自我重建计划
            </p>
            <div className="flex flex-col gap-3">
              {page4.plan.map((step, i) => (
                <motion.div
                  key={step.week}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="rounded-xl border border-border/40 p-4"
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded-full bg-[#A3B18A]/15 px-2.5 py-0.5 text-xs font-medium text-[#7D8F69]">
                      {step.week}
                    </span>
                    <span className="text-sm font-medium text-foreground">{step.task}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-foreground/75">{step.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Core exercise */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="rounded-xl bg-[#A3B18A]/8 p-5"
          >
            <p className="mb-3 text-sm font-semibold text-foreground">
              核心练习：{page4.coreExercise.name}
            </p>
            <ol className="flex flex-col gap-2">
              {page4.coreExercise.steps.map((step, i) => (
                <li key={i} className="flex items-start gap-2 text-sm leading-relaxed text-foreground/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#A3B18A]/20 text-xs font-medium text-[#588157]">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </motion.div>
        </div>

        {/* ============================== */}
        {/* FINAL SUMMARY                  */}
        {/* ============================== */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
        >
          <h3 className="mb-4 font-serif text-lg font-semibold text-foreground">
            综合分析与最终建议
          </h3>
          <p className="text-sm leading-7 text-foreground/80 md:text-[15px]">
            {finalSummary}
          </p>
        </motion.div>

        {/* ============================== */}
        {/* Quote                          */}
        {/* ============================== */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6 rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
        >
          <div className="mb-3 flex justify-center">
            <Quote className="h-5 w-5 text-[#A3B18A]" />
          </div>
          <p className="text-center font-serif text-sm leading-relaxed text-foreground italic md:text-base">
            {`"${quote.text}"`}
          </p>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            {`-- ${quote.author}`}
          </p>
        </motion.div>

        {/* ============================== */}
        {/* Letter to future self (Easter egg) */}
        {/* ============================== */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 rounded-2xl border border-[#DDA15E]/20 bg-[#DDA15E]/5 p-6"
        >
          <div className="mb-3 flex items-center gap-2">
            <PenLine className="h-4 w-4 text-[#DDA15E]" />
            <h4 className="font-serif text-sm font-semibold text-foreground">
              写给三个月后的自己
            </h4>
          </div>
          <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
            此刻你的心情、你的纠结、你想对未来的自己说的话 -- 把它们写下来。三个月后，回来看看这封信，你会发现自己已经走了很远。
          </p>

          {letterSaved ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-xl bg-card p-4"
            >
              <p className="mb-2 text-xs text-muted-foreground">
                你的信已保存在浏览器中。三个月后再来看看吧。
              </p>
              <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground/80 italic">
                {letterText}
              </p>
            </motion.div>
          ) : (
            <div className="flex flex-col gap-3">
              <textarea
                value={letterText}
                onChange={(e) => setLetterText(e.target.value)}
                placeholder="亲爱的三个月后的我，此刻我想告诉你..."
                rows={4}
                className="w-full resize-none rounded-xl border border-border bg-card p-4 text-sm leading-relaxed text-foreground placeholder:text-muted-foreground/50 focus:border-[#DDA15E]/50 focus:outline-none focus:ring-1 focus:ring-[#DDA15E]/30"
              />
              <button
                onClick={handleSaveLetter}
                disabled={!letterText.trim()}
                className={`inline-flex items-center justify-center gap-2 self-end rounded-full px-5 py-2 text-sm font-medium transition-all ${
                  letterText.trim()
                    ? "bg-[#DDA15E] text-white hover:bg-[#C88B4A]"
                    : "cursor-not-allowed bg-muted text-muted-foreground"
                }`}
              >
                <Send className="h-3.5 w-3.5" />
                封存这封信
              </button>
            </div>
          )}
        </motion.div>

        {/* Restart */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-2.5 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            <RotateCcw className="h-4 w-4" />
            重新评估
          </button>
          <p className="mt-4 text-xs text-muted-foreground/60">
            本测评仅供参考，不构成专业心理咨询建议。如有需要，请寻求专业帮助。
          </p>
        </motion.div>
      </div>
    </div>
  )
}
