"use client"

import type React from "react"

import { useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Plus, Edit, Trash2, DollarSign, Award, AlertCircle, CheckCircle } from "lucide-react"
import { useRouter } from "next/navigation"

interface Subject {
  id: string
  name: string
  category: string
  description?: string
}

interface TutorSubject {
  id: string
  experience_level: number
  hourly_rate: number
  subject: Subject
}

interface SubjectManagementProps {
  allSubjects: Subject[]
  tutorSubjects: TutorSubject[]
  tutorId: string
}

export function SubjectManagement({ allSubjects, tutorSubjects, tutorId }: SubjectManagementProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)
  const [editingSubject, setEditingSubject] = useState<TutorSubject | null>(null)
  const [formData, setFormData] = useState({
    subjectId: "",
    experienceLevel: "3",
    hourlyRate: "25",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const router = useRouter()

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "mathematics":
        return "bg-blue-100 text-blue-700"
      case "sciences":
        return "bg-green-100 text-green-700"
      case "languages":
        return "bg-purple-100 text-purple-700"
      case "humanities":
        return "bg-orange-100 text-orange-700"
      case "arts":
        return "bg-pink-100 text-pink-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getExperienceLabel = (level: number) => {
    switch (level) {
      case 1:
        return "Beginner"
      case 2:
        return "Novice"
      case 3:
        return "Intermediate"
      case 4:
        return "Advanced"
      case 5:
        return "Expert"
      default:
        return "Unknown"
    }
  }

  const availableSubjects = allSubjects.filter((subject) => !tutorSubjects.some((ts) => ts.subject.id === subject.id))

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    try {
      const supabase = createClient()

      const { error } = await supabase.from("tutor_subjects").insert({
        tutor_id: tutorId,
        subject_id: formData.subjectId,
        experience_level: Number.parseInt(formData.experienceLevel),
        hourly_rate: Number.parseFloat(formData.hourlyRate),
      })

      if (error) throw error

      setMessage({ type: "success", text: "Subject added successfully!" })
      setFormData({ subjectId: "", experienceLevel: "3", hourlyRate: "25" })
      setIsAddModalOpen(false)
      router.refresh()
    } catch (error: unknown) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "An error occurred",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateSubject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingSubject) return

    setIsLoading(true)
    setMessage(null)

    try {
      const supabase = createClient()

      const { error } = await supabase
        .from("tutor_subjects")
        .update({
          experience_level: Number.parseInt(formData.experienceLevel),
          hourly_rate: Number.parseFloat(formData.hourlyRate),
        })
        .eq("id", editingSubject.id)

      if (error) throw error

      setMessage({ type: "success", text: "Subject updated successfully!" })
      setEditingSubject(null)
      setFormData({ subjectId: "", experienceLevel: "3", hourlyRate: "25" })
      router.refresh()
    } catch (error: unknown) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "An error occurred",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteSubject = async (subjectId: string) => {
    if (!confirm("Are you sure you want to remove this subject?")) return

    setIsLoading(true)
    setMessage(null)

    try {
      const supabase = createClient()

      const { error } = await supabase.from("tutor_subjects").delete().eq("id", subjectId)

      if (error) throw error

      setMessage({ type: "success", text: "Subject removed successfully!" })
      router.refresh()
    } catch (error: unknown) {
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "An error occurred",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const openEditModal = (tutorSubject: TutorSubject) => {
    setEditingSubject(tutorSubject)
    setFormData({
      subjectId: tutorSubject.subject.id,
      experienceLevel: tutorSubject.experience_level.toString(),
      hourlyRate: tutorSubject.hourly_rate.toString(),
    })
  }

  return (
    <div className="space-y-6">
      {message && (
        <Alert className={message.type === "error" ? "border-red-200 bg-red-50" : "border-green-200 bg-green-50"}>
          {message.type === "error" ? <AlertCircle className="h-4 w-4" /> : <CheckCircle className="h-4 w-4" />}
          <AlertDescription className={message.type === "error" ? "text-red-700" : "text-green-700"}>
            {message.text}
          </AlertDescription>
        </Alert>
      )}

      {/* Current Subjects */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Your Teaching Subjects</CardTitle>
            <CardDescription>Subjects you're currently offering tutoring for</CardDescription>
          </div>
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Add Subject
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Subject</DialogTitle>
                <DialogDescription>Add a new IB subject that you'd like to tutor</DialogDescription>
              </DialogHeader>

              <form onSubmit={handleAddSubject} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Select value={formData.subjectId} onValueChange={(value) => handleInputChange("subjectId", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableSubjects.map((subject) => (
                        <SelectItem key={subject.id} value={subject.id}>
                          {subject.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="experience">Experience Level</Label>
                    <Select
                      value={formData.experienceLevel}
                      onValueChange={(value) => handleInputChange("experienceLevel", value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Beginner</SelectItem>
                        <SelectItem value="2">Novice</SelectItem>
                        <SelectItem value="3">Intermediate</SelectItem>
                        <SelectItem value="4">Advanced</SelectItem>
                        <SelectItem value="5">Expert</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="rate">Hourly Rate ($)</Label>
                    <Input
                      id="rate"
                      type="number"
                      min="5"
                      max="200"
                      step="0.50"
                      value={formData.hourlyRate}
                      onChange={(e) => handleInputChange("hourlyRate", e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 bg-transparent"
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isLoading || !formData.subjectId} className="flex-1">
                    {isLoading ? "Adding..." : "Add Subject"}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          {tutorSubjects.length === 0 ? (
            <div className="text-center py-12">
              <Plus className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No subjects added yet</h3>
              <p className="text-gray-600 mb-4">
                Add the IB subjects you'd like to tutor to start receiving booking requests.
              </p>
              <Button onClick={() => setIsAddModalOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Subject
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tutorSubjects.map((tutorSubject) => (
                <div
                  key={tutorSubject.id}
                  className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-gray-900">{tutorSubject.subject.name}</h4>
                      <Badge className={getCategoryColor(tutorSubject.subject.category)} variant="secondary">
                        {tutorSubject.subject.category}
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => openEditModal(tutorSubject)}>
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteSubject(tutorSubject.id)}
                        className="text-red-600 hover:text-red-700 bg-transparent"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1 text-gray-600">
                        <Award className="w-3 h-3" />
                        Experience:
                      </span>
                      <span className="font-medium">{getExperienceLabel(tutorSubject.experience_level)}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1 text-gray-600">
                        <DollarSign className="w-3 h-3" />
                        Hourly Rate:
                      </span>
                      <span className="font-medium">${tutorSubject.hourly_rate}/hr</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Subject Modal */}
      <Dialog open={!!editingSubject} onOpenChange={() => setEditingSubject(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Subject</DialogTitle>
            <DialogDescription>
              Update your experience level and hourly rate for {editingSubject?.subject.name}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleUpdateSubject} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="experience">Experience Level</Label>
                <Select
                  value={formData.experienceLevel}
                  onValueChange={(value) => handleInputChange("experienceLevel", value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Beginner</SelectItem>
                    <SelectItem value="2">Novice</SelectItem>
                    <SelectItem value="3">Intermediate</SelectItem>
                    <SelectItem value="4">Advanced</SelectItem>
                    <SelectItem value="5">Expert</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="rate">Hourly Rate ($)</Label>
                <Input
                  id="rate"
                  type="number"
                  min="5"
                  max="200"
                  step="0.50"
                  value={formData.hourlyRate}
                  onChange={(e) => handleInputChange("hourlyRate", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingSubject(null)}
                className="flex-1 bg-transparent"
              >
                Cancel
              </Button>
              <Button type="submit" disabled={isLoading} className="flex-1">
                {isLoading ? "Updating..." : "Update Subject"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
