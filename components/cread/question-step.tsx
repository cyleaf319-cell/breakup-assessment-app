"use client"

import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { questions, optionLabels, dimensionShortLabels, type Dimension } from "@/lib/questions"
import { useState, useCallback, useMemo } from "react"

interface QuestionStepProps {
  answers: Record<number, number>
  onAnswer: (questionId: number, value: number) => void
  onComplete: () => void
  onBack: () => void
}

const QUESTIONS_PER_PAGE = 3

export function QuestionStep({ answers, onAnswer, onComplete, onBack }: QuestionStepProps) {
  const [currentPage, setCurrentPage] = useState(0)
  const totalPages = Math.ceil(questions.length / QUESTIONS_PER_PAGE)
  const answeredCount = Object.keys(answers).length
  const progress = (answeredCount / questions.length) * 100

  const currentQuestions = useMemo(
    () => questions.slice(currentPage * QUESTIONS_PER_PAGE, (currentPage + 1) * QUESTIONS_PER_PAGE),
    [currentPage]
  )

  const currentDimension = currentQuestions[0]?.dimension as Dimension
  const dimensionQuestions = questions.filter((q) => q.dimension === currentDimension)
  const dimensionIndex = Math.floor(questions.indexOf(currentQuestions[0]) / 12) + 1

  const allCurrentAnswered = currentQuestions.every((q) => answers[q.id] !== undefined)

  const handleNext = useCallback(() => {
    if (currentPage < totalPages - 1) {
      setCurrentPage((p) => p + 1)
    } else {
      onComplete()
    }
  }, [currentPage, totalPages, onComplete])

  const handlePrev = useCallback(() => {
    if (currentPage > 0) {
      setCurrentPage((p) => p - 1)
    } else {
      onBack()
    }
  }, [currentPage, onBack])

  const isLastPage = currentPage === totalPages - 1
  const allAnswered = answeredCount === questions.length

  return (
    <div className="flex min-h-screen flex-col px-4 py-6 md:py-10">
      <div className="mx-auto w-full max-w-2xl">
        {/* Progress bar */}
        <div className="mb-6">
          <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>
              维度 {dimensionIndex}/5 &middot; {dimensionShortLabels[currentDimension]}
            </span>
            <span>
              {answeredCount}/{questions.length} 题
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <motion.div
              className="h-full rounded-full bg-[#A3B18A]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* Questions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            {currentQuestions.map((question, idx) => {
              const globalIdx = currentPage * QUESTIONS_PER_PAGE + idx + 1
              return (
                <div
                  key={question.id}
                  className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm md:p-6"
                >
                  <p className="mb-4 text-sm leading-relaxed text-foreground md:text-base">
                    <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#A3B18A]/15 text-xs font-medium text-[#7D8F69]">
                      {globalIdx}
                    </span>
                    {question.text}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {optionLabels.map((option) => {
                      const isSelected = answers[question.id] === option.value
                      return (
                        <button
                          key={option.value}
                          onClick={() => onAnswer(question.id, option.value)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs transition-all md:text-sm ${
                            isSelected
                              ? "border-[#A3B18A] bg-[#A3B18A] text-white shadow-sm"
                              : "border-border bg-card text-muted-foreground hover:border-[#A3B18A]/50 hover:text-foreground"
                          }`}
                        >
                          {option.label}
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4" />
            {currentPage === 0 ? "返回" : "上一组"}
          </button>

          {isLastPage ? (
            <button
              onClick={handleNext}
              disabled={!allAnswered}
              className={`inline-flex items-center gap-1 rounded-full px-6 py-2 text-sm font-medium transition-all ${
                allAnswered
                  ? "bg-[#A3B18A] text-white shadow-sm hover:bg-[#8FA176]"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              查看结果
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!allCurrentAnswered}
              className={`inline-flex items-center gap-1 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                allCurrentAnswered
                  ? "bg-[#A3B18A] text-white shadow-sm hover:bg-[#8FA176]"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              下一组
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
