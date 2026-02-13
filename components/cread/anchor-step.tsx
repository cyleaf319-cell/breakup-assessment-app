"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, AlertTriangle } from "lucide-react"
import { anchorQuestions, type AnchorAnswer } from "@/lib/questions"
import { useState, useCallback } from "react"

interface AnchorStepProps {
  anchorAnswers: Partial<AnchorAnswer>
  onUpdateAnchor: (answers: Partial<AnchorAnswer>) => void
  onComplete: () => void
  onBack: () => void
}

export function AnchorStep({ anchorAnswers, onUpdateAnchor, onComplete, onBack }: AnchorStepProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const steps = ["habit", "pain", "future"] as const

  const current = steps[currentStep]

  const canProceed = (() => {
    if (current === "habit") return !!anchorAnswers.habit
    if (current === "pain") return (anchorAnswers.pain?.length ?? 0) > 0
    if (current === "future") return !!anchorAnswers.future
    return false
  })()

  const handleNext = useCallback(() => {
    if (currentStep < 2) {
      setCurrentStep((p) => p + 1)
    } else {
      onComplete()
    }
  }, [currentStep, onComplete])

  const handlePrev = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep((p) => p - 1)
    } else {
      onBack()
    }
  }, [currentStep, onBack])

  const handlePainToggle = useCallback(
    (value: string) => {
      const current = anchorAnswers.pain ?? []
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value]
      onUpdateAnchor({ ...anchorAnswers, pain: next })
    },
    [anchorAnswers, onUpdateAnchor],
  )

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10 md:py-16">
      <div className="w-full max-w-lg">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#DDA15E]/15">
            <AlertTriangle className="h-6 w-6 text-[#DDA15E]" strokeWidth={1.5} />
          </div>
          <h2 className="mb-2 font-serif text-xl font-semibold text-foreground">
            深度锚点问题
          </h2>
          <p className="text-sm text-muted-foreground">
            以下 3 个问题将帮助我们更精准地定位你的心理状态
          </p>
          <div className="mx-auto mt-4 flex w-24 items-center justify-center gap-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-colors ${
                  i <= currentStep ? "bg-[#DDA15E]" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm"
          >
            {current === "habit" && (
              <>
                <p className="mb-6 text-sm leading-relaxed text-foreground md:text-base">
                  {anchorQuestions.habit.text}
                </p>
                <div className="flex flex-col gap-3">
                  {anchorQuestions.habit.options.map((opt) => {
                    const isSelected = anchorAnswers.habit === opt.value
                    return (
                      <button
                        key={opt.value}
                        onClick={() => onUpdateAnchor({ ...anchorAnswers, habit: opt.value })}
                        className={`rounded-xl border p-4 text-left text-sm transition-all ${
                          isSelected
                            ? "border-[#DDA15E] bg-[#DDA15E]/8 text-foreground"
                            : "border-border bg-card text-muted-foreground hover:border-[#DDA15E]/40 hover:text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </>
            )}

            {current === "pain" && (
              <>
                <p className="mb-6 text-sm leading-relaxed text-foreground md:text-base">
                  {anchorQuestions.pain.text}
                </p>
                <div className="flex flex-col gap-3">
                  {anchorQuestions.pain.options.map((opt) => {
                    const isSelected = anchorAnswers.pain?.includes(opt.value) ?? false
                    return (
                      <button
                        key={opt.value}
                        onClick={() => handlePainToggle(opt.value)}
                        className={`rounded-xl border p-4 text-left text-sm transition-all ${
                          isSelected
                            ? "border-[#DDA15E] bg-[#DDA15E]/8 text-foreground"
                            : "border-border bg-card text-muted-foreground hover:border-[#DDA15E]/40 hover:text-foreground"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border text-xs ${
                              isSelected
                                ? "border-[#DDA15E] bg-[#DDA15E] text-white"
                                : "border-muted-foreground/30"
                            }`}
                          >
                            {isSelected ? "\u2713" : ""}
                          </span>
                          {opt.label}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </>
            )}

            {current === "future" && (
              <>
                <p className="mb-6 text-sm leading-relaxed text-foreground md:text-base">
                  {anchorQuestions.future.text}
                </p>
                <div className="flex flex-col gap-3">
                  {anchorQuestions.future.options.map((opt) => {
                    const isSelected = anchorAnswers.future === opt.value
                    return (
                      <button
                        key={opt.value}
                        onClick={() => onUpdateAnchor({ ...anchorAnswers, future: opt.value })}
                        className={`rounded-xl border p-4 text-left text-sm transition-all ${
                          isSelected
                            ? "border-[#DDA15E] bg-[#DDA15E]/8 text-foreground"
                            : "border-border bg-card text-muted-foreground hover:border-[#DDA15E]/40 hover:text-foreground"
                        }`}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            {currentStep === 0 ? "返回" : "上一题"}
          </button>
          <button
            onClick={handleNext}
            disabled={!canProceed}
            className={`inline-flex items-center gap-1 rounded-full px-5 py-2 text-sm font-medium transition-all ${
              canProceed
                ? "bg-[#DDA15E] text-white shadow-sm hover:bg-[#C88B4A]"
                : "cursor-not-allowed bg-muted text-muted-foreground"
            }`}
          >
            {currentStep === 2 ? "进入正式评估" : "下一题"}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
