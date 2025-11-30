"use client"

import { useState } from "react"
import { ArrowLeft, Camera, HelpCircle, Lock } from "lucide-react"

interface CardDetailsProps {
  onBack: () => void
  onAddCard: (cardData: CardData) => void
}

interface CardData {
  number: string
  expiry: string
  cvv: string
  name: string
}

export function CardDetails({ onBack, onAddCard }: CardDetailsProps) {
  const [cardData, setCardData] = useState<CardData>({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  })

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    return parts.length ? parts.join(" ") : value
  }

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4)
    }
    return v
  }

  const displayCardNumber = cardData.number || "0000 0000 0000 0000"
  const displayName = cardData.name || "CARD HOLDER"
  const displayExpiry = cardData.expiry || "MM/YY"

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f6f6f8] to-white dark:from-slate-950 dark:to-slate-900 flex flex-col">
      {/* Header */}
      <header className="flex items-center px-4 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-b border-[#E5E7EB] dark:border-slate-800">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-[#212121] dark:text-white" />
        </button>
        <span className="flex-1 text-center font-bold text-[#212121] dark:text-white pr-8">
          Credit/Debit Card Details
        </span>
      </header>

      {/* Content */}
      <div className="flex-1 p-4 pb-32">
        {/* Card Visual */}
        <div className="bg-gradient-to-br from-gray-700 to-gray-900 rounded-2xl p-6 mb-8 text-white shadow-2xl">
          <div className="flex justify-between items-start mb-8">
            <div className="w-10 h-8 bg-gradient-to-br from-yellow-300 to-yellow-500 rounded-md flex items-center justify-center">
              <div className="w-6 h-5 border border-yellow-600 rounded-sm" />
            </div>
            <span className="text-white text-lg font-bold italic">VISA</span>
          </div>
          <p className="text-2xl font-mono tracking-widest mb-6">{displayCardNumber}</p>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs uppercase text-gray-400 mb-1">Card Holder</p>
              <p className="font-medium tracking-wide">{displayName}</p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase text-gray-400 mb-1">Expires</p>
              <p className="font-medium tracking-wide">{displayExpiry}</p>
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4">
          {/* Card Number */}
          <div>
            <label className="text-sm font-medium text-[#212121] dark:text-white mb-2 block">Card Number</label>
            <div className="flex items-center bg-white dark:bg-slate-800 rounded-xl border border-[#E5E7EB] dark:border-slate-700 overflow-hidden focus-within:ring-2 focus-within:ring-[#31b5ef]">
              <input
                type="text"
                value={cardData.number}
                onChange={(e) => setCardData({ ...cardData, number: formatCardNumber(e.target.value) })}
                placeholder="0000 0000 0000 0000"
                maxLength={19}
                className="flex-1 p-4 bg-transparent border-0 focus:ring-0 text-[#212121] dark:text-white placeholder:text-[#6D6D6D]"
              />
              <button className="p-4 text-[#6D6D6D]">
                <Camera className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Expiry and CVV */}
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="text-sm font-medium text-[#212121] dark:text-white mb-2 block">Expiry Date</label>
              <input
                type="text"
                value={cardData.expiry}
                onChange={(e) => setCardData({ ...cardData, expiry: formatExpiry(e.target.value) })}
                placeholder="MM/YY"
                maxLength={5}
                className="w-full p-4 bg-white dark:bg-slate-800 rounded-xl border border-[#E5E7EB] dark:border-slate-700 focus:ring-2 focus:ring-[#31b5ef] text-[#212121] dark:text-white placeholder:text-[#6D6D6D]"
              />
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-[#212121] dark:text-white mb-2 flex items-center gap-1">
                CVV
                <HelpCircle className="w-4 h-4 text-[#6D6D6D]" />
              </label>
              <input
                type="text"
                value={cardData.cvv}
                onChange={(e) => setCardData({ ...cardData, cvv: e.target.value.replace(/\D/g, "").slice(0, 4) })}
                placeholder="123"
                maxLength={4}
                className="w-full p-4 bg-white dark:bg-slate-800 rounded-xl border border-[#E5E7EB] dark:border-slate-700 focus:ring-2 focus:ring-[#31b5ef] text-[#212121] dark:text-white placeholder:text-[#6D6D6D]"
              />
            </div>
          </div>

          {/* Name on Card */}
          <div>
            <label className="text-sm font-medium text-[#212121] dark:text-white mb-2 block">Name on Card</label>
            <input
              type="text"
              value={cardData.name}
              onChange={(e) => setCardData({ ...cardData, name: e.target.value.toUpperCase() })}
              placeholder="JUAN DELA CRUZ"
              className="w-full p-4 bg-white dark:bg-slate-800 rounded-xl border border-[#E5E7EB] dark:border-slate-700 focus:ring-2 focus:ring-[#31b5ef] text-[#212121] dark:text-white placeholder:text-[#6D6D6D]"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border-t border-[#E5E7EB] dark:border-slate-800">
        <button
          onClick={() => onAddCard(cardData)}
          className="w-full py-4 rounded-xl bg-gradient-to-r from-[#41a1f3] via-[#31b5ef] to-[#1fcaeb] text-white font-bold shadow-lg shadow-[#31b5ef]/30 hover:shadow-xl transition-all active:scale-[0.98]"
        >
          Add Card
        </button>
        <div className="flex items-center justify-center gap-2 mt-3">
          <Lock className="w-4 h-4 text-[#6D6D6D]" />
          <p className="text-sm text-[#6D6D6D]">Your payment information is securely encrypted.</p>
        </div>
      </div>
    </div>
  )
}
