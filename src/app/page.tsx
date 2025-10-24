"use client"

import { useState, useEffect } from "react"
import { Heart } from "lucide-react"
import Confetti from "@/app/components/confetti"
import BirthdayCard from "@/app/components/birthday-card"
import PhotoGallery from "@/app/components/photo-gallery"
import MessageBoard from "@/app/components/message-board"

export default function Home() {
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    setShowConfetti(true)
  }, [])

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-red-50 overflow-hidden">
      {showConfetti && <Confetti />}

      {/* Header */}
      <header className="pt-8 pb-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          <h1 className="text-4xl md:text-5xl font-bold text-rose-900">Happy Birthday</h1>
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
        </div>
        <p className="text-rose-700 text-lg">To My Beautiful Girlfriend</p>
      </header>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-12">
        {/* Birthday Card */}
        <BirthdayCard />

        {/* Photo Gallery */}
        <PhotoGallery />

        {/* Message Board */}
        <MessageBoard />

        {/* Floating Hearts Background */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${3 + i}s ease-in-out infinite`,
              }}
            >
              <Heart className="w-8 h-8 text-rose-300 fill-rose-300 opacity-30" />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) rotate(10deg);
            opacity: 0.5;
          }
        }
      `}</style>
    </main>
  )
}
