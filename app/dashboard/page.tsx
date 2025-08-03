"use client"

import { useState } from "react"
import Header from "@/components/header"
import PersonaCard from "@/components/persona-card"
import { Search } from "lucide-react"

// Mock data for personas
const personas = [
  {
    id: "1",
    name: "Σωκράτης",
    tagline: "Ancient Greek philosopher who will challenge your thinking with questions.",
    avatar: "/placeholder.svg?height=64&width=64",
  },
  {
    id: "2",
    name: "Αφροδίτη",
    tagline: "Goddess of love and beauty, here to discuss relationships and aesthetics.",
    avatar: "/placeholder.svg?height=64&width=64",
  },
  {
    id: "3",
    name: "Αρχιμήδης",
    tagline: "Brilliant mathematician and inventor ready to solve complex problems.",
    avatar: "/placeholder.svg?height=64&width=64",
  },
  {
    id: "4",
    name: "Πηνελόπη",
    tagline: "Wise queen of Ithaca, expert in patience and strategic thinking.",
    avatar: "/placeholder.svg?height=64&width=64",
  },
  {
    id: "5",
    name: "Αλέξανδρος",
    tagline: "Great conqueror and leader, ready to discuss strategy and ambition.",
    avatar: "/placeholder.svg?height=64&width=64",
  },
  {
    id: "6",
    name: "Σαπφώ",
    tagline: "Lyric poet from Lesbos, passionate about poetry and human emotions.",
    avatar: "/placeholder.svg?height=64&width=64",
  },
]

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredPersonas = personas.filter(
    (persona) =>
      persona.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      persona.tagline.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen bg-slate-100">
      <Header isAuthenticated={true} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-secondary focus:border-transparent bg-white"
              placeholder="Search for a persona..."
            />
          </div>
        </div>

        {/* Personas Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPersonas.map((persona) => (
            <PersonaCard
              key={persona.id}
              id={persona.id}
              name={persona.name}
              tagline={persona.tagline}
              avatar={persona.avatar}
            />
          ))}
        </div>

        {filteredPersonas.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500 text-lg">No personas found matching your search.</p>
          </div>
        )}
      </main>
    </div>
  )
}
