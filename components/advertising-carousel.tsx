"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface Sponsor {
  id: number
  name: string
  image: string
}

const sponsors: Sponsor[] = [
  {
    id: 1,
    name: "Korean Snacks - Homemade Kimchi with Love",
    image: "/images/a06b2628-d851-428d-8e77.jpeg",
  },
  {
    id: 2,
    name: "Ilocos Bagnet Meals",
    image: "/images/3f5324bc-30c9-4e75-abc1.jpeg",
  },
  {
    id: 3,
    name: "SPUDelicious Jacket Potato",
    image: "/images/51719907-f703-4dc9-ad0d.jpeg",
  },
  {
    id: 4,
    name: "Cocinero",
    image: "/images/da40867e-4767-4ed3-b2f4.jpeg",
  },
  {
    id: 5,
    name: "BNB Toys & Merch",
    image: "/images/2e298b6d-2f6a-4c98-8a55.jpeg",
  },
  {
    id: 6,
    name: "Bucket Cravings - Rion's Best",
    image: "/images/02b94389-c037-48ac-ab25.jpeg",
  },
  {
    id: 7,
    name: "Grahm & Go - Mango Graham Shake",
    image: "/images/da37cb7e-8020-4b12-96fb.jpeg",
  },
  {
    id: 8,
    name: "Matthew & Marco Totobits",
    image: "/images/ed9da627-24bf-45e9-93b0.jpeg",
  },
  {
    id: 9,
    name: "Move and Brew",
    image: "/images/21014f2a-facd-4305-80de.jpeg",
  },
  {
    id: 10,
    name: "Magkape - Coffee Fruity",
    image: "/images/388cdfa3-8201-4e5b-ad80.jpeg",
  },
]

type TransitionEffect = "slide" | "fade" | "zoom"

interface AdvertisingCarouselProps {
  autoPlayInterval?: number
  transitionEffect?: TransitionEffect
  showControls?: boolean
  showIndicators?: boolean
}

export function AdvertisingCarousel({
  autoPlayInterval = 5000,
  transitionEffect = "slide",
  showControls = true,
  showIndicators = true,
}: AdvertisingCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  const goToNext = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex((prev) => (prev + 1) % sponsors.length)
    setTimeout(() => setIsTransitioning(false), 500)
  }, [isTransitioning])

  const goToPrevious = useCallback(() => {
    if (isTransitioning) return
    setIsTransitioning(true)
    setCurrentIndex((prev) => (prev - 1 + sponsors.length) % sponsors.length)
    setTimeout(() => setIsTransitioning(false), 500)
  }, [isTransitioning])

  const goToIndex = useCallback(
    (index: number) => {
      if (isTransitioning || index === currentIndex) return
      setIsTransitioning(true)
      setCurrentIndex(index)
      setTimeout(() => setIsTransitioning(false), 500)
    },
    [isTransitioning, currentIndex],
  )

  useEffect(() => {
    if (isPaused) return
    const interval = setInterval(goToNext, autoPlayInterval)
    return () => clearInterval(interval)
  }, [autoPlayInterval, goToNext, isPaused])

  const getTransitionClasses = () => {
    switch (transitionEffect) {
      case "fade":
        return "transition-opacity duration-500 ease-in-out"
      case "zoom":
        return "transition-all duration-500 ease-in-out"
      case "slide":
      default:
        return "transition-transform duration-500 ease-in-out"
    }
  }

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 shadow-md"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2">
        <p className="text-center text-white text-xs font-semibold tracking-wider uppercase">Our Sponsors & Partners</p>
      </div>

      {/* Carousel Container */}
      <div className="relative aspect-[16/10] sm:aspect-[16/8] overflow-hidden">
        {transitionEffect === "slide" ? (
          <div
            className="flex h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {sponsors.map((sponsor) => (
              <div key={sponsor.id} className="min-w-full h-full flex items-center justify-center p-4">
                <div className="relative w-full h-full max-w-[280px] max-h-[200px]">
                  <Image
                    src={sponsor.image || "/placeholder.svg"}
                    alt={sponsor.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 280px, 320px"
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative h-full">
            {sponsors.map((sponsor, index) => (
              <div
                key={sponsor.id}
                className={cn(
                  "absolute inset-0 flex items-center justify-center p-4",
                  getTransitionClasses(),
                  transitionEffect === "fade" && (index === currentIndex ? "opacity-100" : "opacity-0"),
                  transitionEffect === "zoom" &&
                    (index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-95"),
                )}
              >
                <div className="relative w-full h-full max-w-[280px] max-h-[200px]">
                  <Image
                    src={sponsor.image || "/placeholder.svg"}
                    alt={sponsor.name}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 280px, 320px"
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Navigation Arrows */}
        {showControls && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center transition-all hover:scale-110"
              aria-label="Previous sponsor"
            >
              <ChevronLeft className="h-5 w-5 text-amber-600" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 hover:bg-white shadow-md flex items-center justify-center transition-all hover:scale-110"
              aria-label="Next sponsor"
            >
              <ChevronRight className="h-5 w-5 text-amber-600" />
            </button>
          </>
        )}
      </div>

      {/* Sponsor Name */}
      <div className="px-4 py-2 bg-white/50">
        <p className="text-center text-sm font-medium text-amber-800 truncate">{sponsors[currentIndex].name}</p>
      </div>

      {/* Indicator Dots */}
      {showIndicators && (
        <div className="flex justify-center gap-1.5 pb-3">
          {sponsors.map((_, index) => (
            <button
              key={index}
              onClick={() => goToIndex(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-300",
                index === currentIndex ? "bg-amber-500 w-4" : "bg-amber-300 hover:bg-amber-400",
              )}
              aria-label={`Go to sponsor ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
