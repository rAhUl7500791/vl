import { useState, useRef } from 'react'
import { Button } from './components/Button'
import { FloatingHearts } from './components/FloatingHearts'

export default function ValentinePage() {
  const [currentSection, setCurrentSection] = useState<'welcome' | 'reasons' | 'roast' | 'facts' | 'proposal' | 'celebration'>('welcome')
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 })
  const noButtonRef = useRef<HTMLButtonElement>(null)

  const reasons = [
    "Your smile brightens my darkest days",
    "The way you laugh is contagious",
    "You make everything feel like an adventure",
    "Your kindness inspires me daily",
    "You're my best friend and soulmate",
    "The way you care about others",
    "You challenge me to be better",
    "Your strength and resilience",
  ]

  const roasts = [
    "You're so bad at poker, I always know when you're lying 😂",
    "Your cooking could double as a chemistry experiment, but I still love you 🔥",
    "You sing like nobody's listening... and everyone wishes they weren't 🎤",
    "Your dance moves could start a new TikTok trend... of what NOT to do 💃",
    "You're so clumsy, you'd trip over air... but you're cute, so I forgive you 🤭",
  ]

  const loveFacts = [
    "Your heartbeat actually syncs with mine when we're together",
    "Love is the strongest human emotion and you make me feel it every day",
    "Studies show that couples who laugh together have stronger bonds",
    "When you see someone you love, your pupils dilate - mine always do with you",
    "Love in the brain activates the same pleasure centers as chocolate and drugs",
    "Long-term couples' heartbeats synchronize over time",
  ]

  const handleNoHover = () => {
    const randomX = Math.random() * 300 - 150
    const randomY = Math.random() * 300 - 150
    setNoButtonPos({ x: randomX, y: randomY })
  }

  const handleYesClick = () => {
    setCurrentSection('celebration')
  }

  const navigateToNext = () => {
    const order: (typeof currentSection)[] = ['welcome', 'reasons', 'roast', 'facts', 'proposal', 'celebration']
    const currentIndex = order.indexOf(currentSection)
    if (currentIndex < order.length - 1) {
      setCurrentSection(order[currentIndex + 1])
    }
  }

  const resetJourney = () => {
    setCurrentSection('welcome')
    setNoButtonPos({ x: 0, y: 0 })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-accent to-background overflow-hidden">
      <FloatingHearts />

      {currentSection === 'welcome' && (
        // Welcome Section
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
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
              onClick={navigateToNext}
              size="lg"
              className="cursor-pointer"
            >
              Open My Heart 💌
            </Button>
          </div>
        </div>
      )}

      {currentSection === 'reasons' && (
        // Reasons Section
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-3xl mx-auto w-full">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-bold text-primary mb-4 text-balance">
                Reasons Why I Love You
              </h2>
              <p className="text-lg text-foreground/80">Here are just some of the reasons you're my Valentine</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {reasons.map((reason, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-4xl flex-shrink-0">💗</span>
                    <p className="text-foreground font-medium text-lg leading-relaxed">{reason}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <Button onClick={navigateToNext} size="lg" className="cursor-pointer">
                Next 💕
              </Button>
            </div>
          </div>
        </div>
      )}

      {currentSection === 'roast' && (
        // Funny Roasts Section
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-3xl mx-auto w-full">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-bold text-primary mb-4 text-balance">
                A Little Teasing 😄
              </h2>
              <p className="text-lg text-foreground/80">Because I can roast you and still love you</p>
            </div>

            <div className="space-y-6 mb-8">
              {roasts.map((roast, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-primary/20 to-accent/20 backdrop-blur rounded-xl p-6 shadow-lg border-2 border-primary/30 hover:border-primary/60 transition-all duration-300"
                >
                  <p className="text-foreground font-medium text-lg leading-relaxed">{roast}</p>
                </div>
              ))}
            </div>

            <div className="bg-white/80 backdrop-blur rounded-xl p-6 text-center mb-8">
              <p className="text-foreground text-lg">
                But honestly... you're perfect to me, even with your quirks 💕
              </p>
            </div>

            <div className="flex justify-center">
              <Button onClick={navigateToNext} size="lg" className="cursor-pointer">
                Next 💖
              </Button>
            </div>
          </div>
        </div>
      )}

      {currentSection === 'facts' && (
        // Love Facts Section
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-3xl mx-auto w-full">
            <div className="text-center mb-12">
              <h2 className="text-5xl md:text-6xl font-bold text-primary mb-4 text-balance">
                Love Facts
              </h2>
              <p className="text-lg text-foreground/80">Science says what my heart already knows</p>
            </div>

            <div className="space-y-6 mb-8">
              {loveFacts.map((fact, index) => (
                <div
                  key={index}
                  className="bg-white/80 backdrop-blur rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <span className="text-4xl flex-shrink-0">✨</span>
                    <p className="text-foreground font-medium text-lg leading-relaxed">{fact}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center">
              <Button onClick={navigateToNext} size="lg" className="cursor-pointer">
                Continue to Proposal 💐
              </Button>
            </div>
          </div>
        </div>
      )}

      {currentSection === 'proposal' && (
        // Proposal Section
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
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
                className="cursor-pointer relative z-20"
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
      )}

      {currentSection === 'celebration' && (
        // Celebration Section
        <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-20">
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

            <div className="flex gap-4 justify-center flex-wrap">
              <Button
                onClick={resetJourney}
                size="lg"
                className="cursor-pointer"
              >
                Start Again 💌
              </Button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
