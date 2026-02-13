"use client"

import { useState, useCallback } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { IntroPage } from "@/components/cread/intro-page"
import { AnchorStep } from "@/components/cread/anchor-step"
import { QuestionStep } from "@/components/cread/question-step"
import { ResultPage } from "@/components/cread/result-page"
import type { AnchorAnswer } from "@/lib/questions"

type Phase = "intro" | "anchor" | "questions" | "result"

export default function Home() {
  const [phase, setPhase] = useState<Phase>("intro")
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [anchorAnswers, setAnchorAnswers] = useState<Partial<AnchorAnswer>>({})

  const handleStart = useCallback(() => {
    setPhase("anchor")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleAnchorComplete = useCallback(() => {
    setPhase("questions")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleAnswer = useCallback((questionId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }, [])

  const handleComplete = useCallback(() => {
    setPhase("result")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleRestart = useCallback(() => {
    setAnswers({})
    setAnchorAnswers({})
    setPhase("intro")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleBackToIntro = useCallback(() => {
    setPhase("intro")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleBackToAnchor = useCallback(() => {
    setPhase("anchor")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {phase === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <IntroPage onStart={handleStart} />
          </motion.div>
        )}

        {phase === "anchor" && (
          <motion.div
            key="anchor"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <AnchorStep
              anchorAnswers={anchorAnswers}
              onUpdateAnchor={setAnchorAnswers}
              onComplete={handleAnchorComplete}
              onBack={handleBackToIntro}
            />
          </motion.div>
        )}

        {phase === "questions" && (
          <motion.div
            key="questions"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <QuestionStep
              answers={answers}
              onAnswer={handleAnswer}
              onComplete={handleComplete}
              onBack={handleBackToAnchor}
            />
          </motion.div>
        )}

        {phase === "result" && (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ResultPage answers={answers} anchorAnswers={anchorAnswers as AnchorAnswer} onRestart={handleRestart} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
