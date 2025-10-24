"use client"

import { useState } from "react"
import { Heart, Sparkles } from "lucide-react"

export default function BirthdayCard() {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className="flex justify-center">
      <div
        className="w-full max-w-md h-80 cursor-pointer perspective"
        onClick={() => setIsFlipped(!isFlipped)}
        style={{
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
          transition: "transform 0.6s",
        }}
      >
        {/* Front of Card */}
        <div
          className="absolute w-full h-full bg-gradient-to-br from-rose-400 to-pink-500 rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center text-center"
          style={{
            backfaceVisibility: "hidden",
          }}
        >
          <Sparkles className="w-12 h-12 text-white mb-4 animate-spin" />
          <h2 className="text-3xl font-bold text-white mb-4">Click to Open</h2>
          <p className="text-white text-lg">Your Special Message</p>
          <Heart className="w-8 h-8 text-white fill-white mt-6 animate-bounce" />
        </div>

        {/* Back of Card */}
        <div
          className="absolute w-full h-full bg-gradient-to-br from-pink-300 to-rose-300 rounded-2xl shadow-2xl p-8 flex flex-col items-center justify-center text-center"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="space-y-4">
            <p className="text-rose-900 text-xl font-semibold">On your special day, I want you to know...</p>
            <p className="text-rose-800 text-base leading-relaxed">
              You make every day brighter with your smile, your laugh, and your incredible spirit. Thank you for being
              the most amazing person in my life.
            </p>
            <p className="text-rose-900 font-bold text-lg mt-6">Happy Birthday! 🎉💕</p>
          </div>
        </div>
      </div>
    </div>
  )
}
