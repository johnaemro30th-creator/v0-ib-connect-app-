"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { DollarSign, AlertCircle, CheckCircle } from "lucide-react"
import { format, addDays } from "date-fns"

interface Subject {
  id: string
  name: string
  category: string
}

interface TutorSubject {
  id: string
  experience_level: number
  hourly_rate: number
  subject: Subject
}

interface Tutor {
  id: string
  full_name: string
}

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  tutor: Tutor
  selectedSubject: TutorSubject | null
  currentUserId: string
}

export function BookingModal({ isOpen, onClose, tutor, selectedSubject, currentUserId }: BookingModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
    time: "",
    duration: "60",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedSubject) return

    setIsLoading(true)
    setMessage(null)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setMessage({ type: "success", text: "Session booked successfully! The tutor will be notified." })

      // Reset form
      setFormData({
        title: "",
        description: "",
        date: "",
        time: "",
        duration: "60",
      })

      // Close modal after a delay
      setTimeout(() => {
        onClose()
        setMessage(null)
      }, 2000)
    } catch (error: unknown) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "An error occurred",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const totalCost = selectedSubject ? (selectedSubject.hourly_rate * Number.parseInt(formData.duration)) / 60 : 0

  // Generate next 14 days for date options
  const dateOptions = Array.from({ length: 14 }, (_, i) => {
    const date = addDays(new Date(), i + 1)
    return {
      value: format(date, "yyyy-MM-dd"),
      label: format(date, "EEEE, MMM d"),
    }
  })

  // Generate time slots
  const timeOptions = Array.from({ length: 24 }, (_, i) => {
    const hour = i.toString().padStart(2, "0")
    return {
      value: `${hour}:00`,
      label: `${hour}:00`,
    }
  })

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Book a Session</DialogTitle>
          <DialogDescription>
            Schedule a tutoring session with {tutor.full_name}
            {selectedSubject && ` for ${selectedSubject.subject.name}`}
          </DialogDescription>
        </DialogHeader>

        {selectedSubject && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-blue-900">{selectedSubject.subject.name}</h4>
                <p className="text-sm text-blue-700">with {tutor.full_name}</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-blue-900 font-medium">
                  <DollarSign className="w-4 h-4" />
                  {selectedSubject.hourly_rate}/hr
                </div>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Session Title</Label>
            <Input
              id="title"
              placeholder="e.g., Math HL - Calculus Help"
              value={formData.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Textarea
              id="description"
              placeholder="What specific topics would you like to cover?"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              className="min-h-20"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Select value={formData.date} onValueChange={(value) => handleInputChange("date", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select date" />
                </SelectTrigger>
                <SelectContent>
                  {dateOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time">Time</Label>
              <Select value={formData.time} onValueChange={(value) => handleInputChange("time", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select time" />
                </SelectTrigger>
                <SelectContent>
                  {timeOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="duration">Duration</Label>
            <Select value={formData.duration} onValueChange={(value) => handleInputChange("duration", value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="30">30 minutes</SelectItem>
                <SelectItem value="60">1 hour</SelectItem>
                <SelectItem value="90">1.5 hours</SelectItem>
                <SelectItem value="120">2 hours</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedSubject && formData.duration && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Cost:</span>
                <span className="text-lg font-bold text-gray-900">${totalCost.toFixed(2)}</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {formData.duration} minutes × ${selectedSubject.hourly_rate}/hour
              </p>
            </div>
          )}

          {message && (
            <Alert className={message.type === "error" ? "border-red-200 bg-red-50" : "border-green-200 bg-green-50"}>
              {message.type === "error" ? <AlertCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
              <AlertDescription className={message.type === "error" ? "text-red-700" : "text-green-700"}>
                {message.text}
              </AlertDescription>
            </Alert>
          )}

          <div className="flex gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? "Booking..." : "Book Session"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
