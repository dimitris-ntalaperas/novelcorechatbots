"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useParams } from "next/navigation"
import Header from "@/components/header"
import ChatMessage from "@/components/chat-message"
import { Send } from "lucide-react"

// Mock persona data
const personaData: Record<string, { name: string; avatar: string }> = {
  "1": { name: "Σωκράτης", avatar: "/placeholder.svg?height=32&width=32" },
  "2": { name: "Αφροδίτη", avatar: "/placeholder.svg?height=32&width=32" },
  "3": { name: "Αρχιμήδης", avatar: "/placeholder.svg?height=32&width=32" },
  "4": { name: "Πηνελόπη", avatar: "/placeholder.svg?height=32&width=32" },
  "5": { name: "Αλέξανδρος", avatar: "/placeholder.svg?height=32&width=32" },
  "6": { name: "Σαπφώ", avatar: "/placeholder.svg?height=32&width=32" },
}

// Mock conversation data
const initialMessages = [
  {
    id: 1,
    message: "Γεια σας! Είμαι εδώ για να σας βοηθήσω. Τι θα θέλατε να συζητήσουμε σήμερα;",
    isUser: false,
    timestamp: "10:30",
  },
]

export default function ChatPage() {
  const params = useParams()
  const personaId = params.personaId as string
  const persona = personaData[personaId]

  const [messages, setMessages] = useState(initialMessages)
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage = {
      id: messages.length + 1,
      message: inputValue,
      isUser: true,
      timestamp: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Αυτό είναι μια πολύ ενδιαφέρουσα ερώτηση. Τι πιστεύετε εσείς;",
        "Ας το εξετάσουμε αυτό πιο προσεκτικά. Μπορείτε να μου πείτε περισσότερα;",
        "Καταλαβαίνω την απορία σας. Ας προσπαθήσουμε να το αναλύσουμε μαζί.",
        "Πολύ καλή παρατήρηση! Αυτό με κάνει να σκεφτώ...",
      ]

      const aiMessage = {
        id: messages.length + 2,
        message: responses[Math.floor(Math.random() * responses.length)],
        isUser: false,
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }),
      }

      setMessages((prev) => [...prev, aiMessage])
      setIsTyping(false)
    }, 1500)
  }

  if (!persona) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-primary-text mb-4">Persona not found</h1>
          <p className="text-slate-600">The persona you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header
        showBackButton={true}
        backHref="/dashboard"
        personaName={persona.name}
        personaAvatar={persona.avatar}
        isAuthenticated={true}
      />

      {/* Chat Messages */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto py-6 space-y-4">
              {messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message.message}
                  isUser={message.isUser}
                  personaAvatar={!message.isUser ? persona.avatar : undefined}
                  timestamp={message.timestamp}
                />
              ))}

              {isTyping && (
                <div className="flex justify-start mb-4">
                  <div className="flex items-end space-x-2">
                    <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden flex-shrink-0">
                      <img
                        src={persona.avatar || "/placeholder.svg"}
                        alt="Persona"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="bg-slate-100 text-primary-text px-4 py-2 rounded-lg rounded-bl-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>
        </div>
      </div>

      {/* Message Composer */}
      <div className="bg-white border-t border-slate-200 p-4">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSendMessage} className="flex space-x-4">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-secondary focus:border-transparent"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={!inputValue.trim() || isTyping}
              className="bg-primary-action text-white p-2 rounded-lg hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-primary-secondary focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
