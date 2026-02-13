'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'

export default function ValentinePage() {
  const [showProposal, setShowProposal] = useState(false)
  const [showCelebration, setShowCelebration] = useState(false)
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })
  const noButtonRef = useRef<HTMLButtonElement>(null)

  const handleNoHover = () => {
    const randomX = Math.random() * 300 - 150
    const randomY = Math.random() * 300 - 150
    setNoButtonPos({ x: randomX, y: randomY })
  }

  const handleYesClick = () => {
    setShowCelebration(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-accent to-background overflow-hidden">
      {/* Floating hearts animation */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute text-primary animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              fontSize: `${20 + Math.random() * 40}px`,
              opacity: 0.1 + Math.random() * 0.3,
              animation: `float ${5 + Math.random() * 5}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            ♥
          </div>
        ))}
      </div>

      {!showProposal ? (
        // Welcome Section
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-2xl mx-auto">
            <div className="mb-8 animate-bounce">
              <span className="text-8xl">💕</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">
              Happy Valentine's Day
            </h1>
            <p className="text-2xl md:text-3xl text-foreground mb-4 font-light">
              Dear Shivani,
            </p>
            <p className="text-lg md:text-xl text-foreground/80 mb-8 leading-relaxed max-w-xl mx-auto">
              You make every day feel like Valentine's Day. Your smile lights up my world, and being with you is my greatest blessing. I've created this special moment just for you.
            </p>
            <Button
              onClick={() => setShowProposal(true)}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Open My Heart 💌
            </Button>
          </div>
        </div>
      ) : !showCelebration ? (
        // Proposal Section
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-2xl mx-auto">
            <div className="mb-8 animate-pulse">
              <span className="text-8xl">💝</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-balance">
              Will you be my Valentine?
            </h2>
            <p className="text-lg text-foreground/80 mb-12">
              I want to spend every moment with you, creating memories and sharing love. Will you make me the happiest person by being my Valentine?
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              {/* Yes Button - Fixed */}
              <Button
                onClick={handleYesClick}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer relative z-20"
              >
                YES! 💕
              </Button>

              {/* No Button - Moving */}
              <button
                ref={noButtonRef}
                onMouseEnter={handleNoHover}
                onTouchStart={handleNoHover}
                className="bg-secondary text-foreground hover:bg-secondary/80 text-lg px-10 py-6 rounded-full shadow-lg transition-all duration-500 cursor-pointer relative overflow-visible"
                style={{
                  transform: `translate(${noButtonPos.x}px, ${noButtonPos.y}px)`,
                }}
              >
                No :(
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Celebration Section
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-2xl mx-auto">
            {/* Animated celebration emojis */}
            <div className="mb-8 flex justify-center gap-4 text-6xl">
              <span className="animate-bounce" style={{ animationDelay: '0s' }}>
                🎉
              </span>
              <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>
                💕
              </span>
              <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>
                🎉
              </span>
            </div>

            <h2 className="text-5xl md:text-6xl font-bold text-primary mb-6 text-balance">
              I'm the Happiest! 🥰
            </h2>

            {/* Animated GIF */}
            <div className="mb-8 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/love-celebration.gif"
                alt="Love celebration"
                className="w-full h-80 object-cover"
              />
            </div>

            <div className="bg-white/80 backdrop-blur rounded-2xl p-8 mb-8 shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-4">From the Bottom of My Heart:</h3>
              <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                Shivani, you are my greatest gift. Every moment spent with you feels magical. Your kindness, beauty, and the way you light up my life - it all means the world to me.
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed mb-4">
                I promise to love you with all my heart, to support your dreams, to make you smile every single day, and to be your forever Valentine.
              </p>
              <p className="text-xl font-semibold text-primary">
                You are my Valentine, my love, my everything. 💗
              </p>
            </div>

            <Button
              onClick={() => {
                setShowCelebration(false)
                setShowProposal(false)
                setNoButtonPos({ x: 0, y: 0 })
              }}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Start Again 💌
            </Button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(-20px) translateX(10px);
          }
        }
      `}</style>
    </div>
  )
}
