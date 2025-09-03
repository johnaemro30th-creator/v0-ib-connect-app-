"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Search, Star, DollarSign, BookOpen, Filter, MapPin } from "lucide-react"
import Link from "next/link"
import { CreateChatButton } from "@/components/create-chat-button" // Import CreateChatButton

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
  bio?: string
  profile_picture_url?: string
  school?: string
  grade_level?: number
  tutor_subjects: TutorSubject[]
}

interface TutorSearchProps {
  tutors: Tutor[]
  subjects: Subject[]
  currentUserId: string
}

export function TutorSearch({ tutors, subjects, currentUserId }: TutorSearchProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedSubject, setSelectedSubject] = useState<string>("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [priceRange, setPriceRange] = useState([0, 100])
  const [experienceLevel, setExperienceLevel] = useState<string>("all")

  const categories = useMemo(() => {
    const cats = Array.from(new Set(subjects.map((s) => s.category)))
    return cats.map((cat) => ({
      value: cat,
      label: cat.charAt(0).toUpperCase() + cat.slice(1),
    }))
  }, [subjects])

  const filteredTutors = useMemo(() => {
    return tutors.filter((tutor) => {
      // Exclude current user
      if (tutor.id === currentUserId) return false

      // Search query filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesName = tutor.full_name.toLowerCase().includes(query)
        const matchesSchool = tutor.school?.toLowerCase().includes(query)
        const matchesSubject = tutor.tutor_subjects.some((ts) => ts.subject.name.toLowerCase().includes(query))
        if (!matchesName && !matchesSchool && !matchesSubject) return false
      }

      // Subject filter
      if (selectedSubject !== "all") {
        const hasSubject = tutor.tutor_subjects.some((ts) => ts.subject.id === selectedSubject)
        if (!hasSubject) return false
      }

      // Category filter
      if (selectedCategory !== "all") {
        const hasCategory = tutor.tutor_subjects.some((ts) => ts.subject.category === selectedCategory)
        if (!hasCategory) return false
      }

      // Price range filter
      const tutorRates = tutor.tutor_subjects.map((ts) => ts.hourly_rate)
      const minRate = Math.min(...tutorRates)
      const maxRate = Math.max(...tutorRates)
      if (maxRate < priceRange[0] || minRate > priceRange[1]) return false

      // Experience level filter
      if (experienceLevel !== "all") {
        const level = Number.parseInt(experienceLevel)
        const hasExperience = tutor.tutor_subjects.some((ts) => ts.experience_level >= level)
        if (!hasExperience) return false
      }

      return true
    })
  }, [tutors, searchQuery, selectedSubject, selectedCategory, priceRange, experienceLevel, currentUserId])

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Filters Sidebar */}
      <div className="lg:col-span-1">
        <Card className="sticky top-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Search */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search tutors, subjects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Subject</label>
              <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                <SelectTrigger>
                  <SelectValue placeholder="All subjects" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All subjects</SelectItem>
                  {subjects.map((subject) => (
                    <SelectItem key={subject.id} value={subject.id}>
                      {subject.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Category</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Price Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                Price Range: ${priceRange[0]} - ${priceRange[1]}/hr
              </label>
              <Slider value={priceRange} onValueChange={setPriceRange} max={100} min={0} step={5} className="w-full" />
            </div>

            {/* Experience Level */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Minimum Experience</label>
              <Select value={experienceLevel} onValueChange={setExperienceLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Any level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any level</SelectItem>
                  <SelectItem value="1">Beginner+</SelectItem>
                  <SelectItem value="2">Novice+</SelectItem>
                  <SelectItem value="3">Intermediate+</SelectItem>
                  <SelectItem value="4">Advanced+</SelectItem>
                  <SelectItem value="5">Expert</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Clear Filters */}
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedSubject("all")
                setSelectedCategory("all")
                setPriceRange([0, 100])
                setExperienceLevel("all")
              }}
              className="w-full bg-transparent"
            >
              Clear Filters
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Tutors Grid */}
      <div className="lg:col-span-3">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-gray-600">
            {filteredTutors.length} tutor{filteredTutors.length !== 1 ? "s" : ""} found
          </p>
        </div>

        {filteredTutors.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No tutors found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your filters to see more results.</p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedSubject("all")
                  setSelectedCategory("all")
                  setPriceRange([0, 100])
                  setExperienceLevel("all")
                }}
                className="bg-transparent"
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTutors.map((tutor) => {
              const minRate = Math.min(...tutor.tutor_subjects.map((ts) => ts.hourly_rate))
              const maxRate = Math.max(...tutor.tutor_subjects.map((ts) => ts.hourly_rate))
              const avgExperience =
                tutor.tutor_subjects.reduce((sum, ts) => sum + ts.experience_level, 0) / tutor.tutor_subjects.length

              return (
                <Card key={tutor.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={tutor.profile_picture_url || "/placeholder.svg"} alt={tutor.full_name} />
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {getInitials(tutor.full_name)}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        <CardTitle className="text-lg">{tutor.full_name}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          {tutor.school && (
                            <div className="flex items-center gap-1 text-sm text-gray-600">
                              <MapPin className="w-3 h-3" />
                              {tutor.school}
                            </div>
                          )}
                          {tutor.grade_level && (
                            <Badge variant="secondary" className="text-xs">
                              Grade {tutor.grade_level}
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="flex items-center gap-1 text-yellow-500">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm font-medium text-gray-900">4.8</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
                          <DollarSign className="w-3 h-3" />
                          {minRate === maxRate ? `$${minRate}` : `$${minRate}-${maxRate}`}/hr
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {tutor.bio && <p className="text-sm text-gray-600 line-clamp-2">{tutor.bio}</p>}

                    {/* Subjects */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Teaching Subjects</h4>
                      <div className="flex flex-wrap gap-2">
                        {tutor.tutor_subjects.slice(0, 3).map((tutorSubject) => (
                          <Badge
                            key={tutorSubject.id}
                            className={getCategoryColor(tutorSubject.subject.category)}
                            variant="secondary"
                          >
                            {tutorSubject.subject.name}
                          </Badge>
                        ))}
                        {tutor.tutor_subjects.length > 3 && (
                          <Badge variant="outline" className="bg-transparent">
                            +{tutor.tutor_subjects.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* Experience */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Experience Level:</span>
                      <span className="font-medium text-gray-900">{getExperienceLabel(Math.round(avgExperience))}</span>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2 pt-2">
                      <Link href={`/tutors/${tutor.id}`} className="flex-1">
                        <Button className="w-full">View Profile</Button>
                      </Link>
                      <CreateChatButton otherUserId={tutor.id} currentUserId={currentUserId}>
                        Message
                      </CreateChatButton>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
