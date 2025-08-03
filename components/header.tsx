"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X, ArrowLeft, User, LogOut } from "lucide-react"

interface HeaderProps {
  showBackButton?: boolean
  backHref?: string
  personaName?: string
  personaAvatar?: string
  isAuthenticated?: boolean
}

export default function Header({
  showBackButton = false,
  backHref = "/dashboard",
  personaName,
  personaAvatar,
  isAuthenticated = true,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left side */}
          <div className="flex items-center space-x-4">
            {showBackButton && (
              <Link href={backHref} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            )}

            {personaName && personaAvatar ? (
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden">
                  <Image
                    src={personaAvatar || "/placeholder.svg"}
                    alt={personaName}
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h1 className="text-lg font-semibold">{personaName}</h1>
              </div>
            ) : (
              <Link href="/dashboard">
                <Image
                  src="https://novelcore.eu/wp-content/uploads/2023/09/Novelcore_logo_trans.png"
                  alt="Novelcore Logo"
                  width={120}
                  height={40}
                  className="h-8 w-auto"
                />
              </Link>
            )}
          </div>

          {/* Right side - Desktop */}
          {isAuthenticated && (
            <>
              <div className="hidden md:flex items-center space-x-4">
                <Link
                  href="/profile"
                  className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-primary-text hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <User className="h-4 w-4" />
                  <span>Profile</span>
                </Link>
                <button className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
                >
                  {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && isAuthenticated && (
          <div className="md:hidden border-t border-slate-200 py-4">
            <div className="flex flex-col space-y-2">
              <Link
                href="/profile"
                className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-primary-text hover:bg-slate-100 rounded-lg transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <User className="h-4 w-4" />
                <span>Profile</span>
              </Link>
              <button className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
