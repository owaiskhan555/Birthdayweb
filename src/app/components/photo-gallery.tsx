"use client"
import type React from "react"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Lock, LockOpen } from "lucide-react"

const photos = [
  {
    id: 1,
    title: "missing those days",
    description: "Our favorite times",
    image: "https://da5vjoh1n6agfm3u.public.blob.vercel-storage.com/first.JPG",
  },
  {
    id: 2,
    title: "memories",
    description: "I will never forget this memories",
    image: "https://da5vjoh1n6agfm3u.public.blob.vercel-storage.com/second.jpg",
  },
  {
    id: 3,
    title: "cutieee💗",
    description: "I love You meri jaan meri cutieee my everything💗😘",
    image: "https://da5vjoh1n6agfm3u.public.blob.vercel-storage.com/third.jpg",
  },
  {
    id: 4,
    title: "no words",
    description: "no words to define this moments",
    image: "https://da5vjoh1n6agfm3u.public.blob.vercel-storage.com/fourth.jpg",
  },
  {
    id: 5,
    title: "Laughs & Love",
    description: "Our favorite times",
    image: "https://da5vjoh1n6agfm3u.public.blob.vercel-storage.com/fifth.jpg",

  },
    {
    id: 6,
    title: "Love",
    description: "Our favorite times",
    image: "https://da5vjoh1n6agfm3u.public.blob.vercel-storage.com/hand.jpg",

  },
]

const GALLERY_PASSWORD = "maheen241007"

export default function PhotoGallery() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [passwordInput, setPasswordInput] = useState("")
  const [error, setError] = useState("")
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordInput === GALLERY_PASSWORD) {
      setIsUnlocked(true)
      setError("")
      setPasswordInput("")
    } else {
      setError("Incorrect password. Try again!")
      setPasswordInput("")
    }
  }

  const nextPhoto = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length)
      setIsTransitioning(false)
    }, 300)
  }

  const prevPhoto = () => {
    setIsTransitioning(true)
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length)
      setIsTransitioning(false)
    }, 300)
  }

  if (!isUnlocked) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8 animate-fadeIn">
        <h2 className="text-2xl md:text-3xl font-bold text-rose-900 mb-6 text-center animate-slideDown">
          Our Beautiful Memories
        </h2>

        <div className="flex flex-col items-center justify-center py-8 md:py-12 px-4 animate-slideUp">
          <Lock className="w-12 md:w-16 h-12 md:h-16 text-rose-500 mb-4 animate-bounce" />
          <p className="text-rose-700 text-center mb-6 max-w-sm text-sm md:text-base">
            This gallery is password protected. Enter the password to view our memories together.
          </p>

          <form onSubmit={handlePasswordSubmit} className="w-full max-w-sm px-4 md:px-0">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Enter password"
                className="flex-1 px-3 md:px-4 py-2 md:py-3 border-2 border-rose-300 rounded-lg focus:outline-none focus:border-rose-500 text-rose-900 placeholder-rose-400 text-sm md:text-base transition-all duration-300 focus:shadow-lg focus:shadow-rose-200"
              />
              <button
                type="submit"
                className="px-4 md:px-6 py-2 md:py-3 bg-rose-500 hover:bg-rose-600 text-white font-semibold rounded-lg transition-all duration-300 text-sm md:text-base whitespace-nowrap hover:shadow-lg hover:shadow-rose-300 hover:scale-105 active:scale-95"
              >
                Unlock
              </button>
            </div>
            {error && <p className="text-red-500 text-xs md:text-sm mt-2 text-center animate-shake">{error}</p>}
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-4 md:p-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4 animate-slideDown">
        <h2 className="text-2xl md:text-3xl font-bold text-rose-900">Our Beautiful Memories</h2>
        <div className="flex items-center gap-2 text-rose-600 animate-pulse">
          <LockOpen className="w-5 h-5" />
          <span className="text-sm font-semibold">Unlocked</span>
        </div>
      </div>

      <div className="relative w-full">
        <div className="bg-gradient-to-br from-rose-100 via-pink-100 to-rose-200 rounded-2xl w-full h-96 sm:h-[450px] md:h-[550px] lg:h-[700px] flex items-center justify-center shadow-2xl border-4 border-rose-100 overflow-hidden">
          <div className="w-full h-full relative flex items-center justify-center p-4 md:p-8">
            <img
              key={currentIndex}
              src={photos[currentIndex].image || "/placeholder.svg"}
              alt={photos[currentIndex].title}
              className={`max-w-full max-h-full object-contain drop-shadow-lg rounded-lg transition-all duration-300 ${
                isTransitioning ? "opacity-0 scale-95" : "opacity-100 scale-100 animate-zoomIn"
              }`}
              onError={(e) => {
                e.currentTarget.src = "/birthday-photo.jpg"
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent p-4 md:p-6 animate-slideUp">
              <h3 className="text-xl md:text-3xl font-bold text-white mb-2">{photos[currentIndex].title}</h3>
              <p className="text-white/95 text-sm md:text-lg">{photos[currentIndex].description}</p>
            </div>
          </div>
        </div>

        <button
          onClick={prevPhoto}
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-rose-500 hover:bg-rose-600 text-white p-2 md:p-3 rounded-full shadow-xl transition-all duration-300 z-10 hover:scale-125 hover:shadow-2xl hover:shadow-rose-400 active:scale-90"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-6 h-6 md:w-7 md:h-7" />
        </button>

        <button
          onClick={nextPhoto}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-rose-500 hover:bg-rose-600 text-white p-2 md:p-3 rounded-full shadow-xl transition-all duration-300 z-10 hover:scale-125 hover:shadow-2xl hover:shadow-rose-400 active:scale-90"
          aria-label="Next photo"
        >
          <ChevronRight className="w-6 h-6 md:w-7 md:h-7" />
        </button>

        <div className="flex justify-center gap-2 mt-6 md:mt-8 flex-wrap">
          {photos.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsTransitioning(true)
                setTimeout(() => {
                  setCurrentIndex(index)
                  setIsTransitioning(false)
                }, 300)
              }}
              className={`transition-all duration-300 rounded-full hover:scale-125 ${
                index === currentIndex
                  ? "bg-rose-500 w-3 h-3 md:w-4 md:h-4 shadow-lg animate-pulse"
                  : "bg-rose-200 w-2 h-2 md:w-3 md:h-3 hover:bg-rose-300"
              }`}
              style={{
                animationDelay: `${index * 50}ms`,
              }}
              aria-label={`Go to photo ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
