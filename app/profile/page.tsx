"use client"

import type React from "react"

import { useState } from "react"
import Header from "@/components/header"
import { User, Bell, LogOut } from "lucide-react"

export default function ProfilePage() {
  const [formData, setFormData] = useState({
    email: "user@example.com",
    displayName: "John Doe",
    notifications: true,
  })

  const [isEdited, setIsEdited] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }))
    setIsEdited(true)
  }

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate saving changes
    console.log("Saving changes:", formData)
    setIsEdited(false)
    // Show success message (in a real app, you'd handle this properly)
    alert("Changes saved successfully!")
  }

  const handleLogout = () => {
    // Simulate logout
    window.location.href = "/"
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <Header isAuthenticated={true} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200">
            <h1 className="text-2xl font-bold text-primary-text">Profile & Settings</h1>
          </div>

          <form onSubmit={handleSaveChanges} className="p-6 space-y-8">
            {/* Profile Section */}
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <User className="h-5 w-5 text-primary-action" />
                <h2 className="text-lg font-semibold text-primary-text">Profile</h2>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-primary-text mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    disabled
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm bg-slate-50 text-slate-500 cursor-not-allowed"
                  />
                  <p className="mt-1 text-xs text-slate-500">Email cannot be changed</p>
                </div>

                <div>
                  <label htmlFor="displayName" className="block text-sm font-medium text-primary-text mb-2">
                    Display Name
                  </label>
                  <input
                    id="displayName"
                    name="displayName"
                    type="text"
                    value={formData.displayName}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-secondary focus:border-transparent"
                    placeholder="Enter your display name"
                  />
                </div>
              </div>
            </div>

            {/* Settings Section */}
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <Bell className="h-5 w-5 text-primary-action" />
                <h2 className="text-lg font-semibold text-primary-text">Settings</h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <label htmlFor="notifications" className="text-sm font-medium text-primary-text">
                      Email Notifications
                    </label>
                    <p className="text-xs text-slate-500">Receive email notifications for new messages</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      id="notifications"
                      name="notifications"
                      type="checkbox"
                      checked={formData.notifications}
                      onChange={handleInputChange}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-secondary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-action"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={!isEdited}
                className="w-full bg-primary-action text-white py-2 px-4 rounded-lg font-medium hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-primary-secondary focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Changes
              </button>
            </div>
          </form>

          {/* Logout Section */}
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium transition-colors"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
