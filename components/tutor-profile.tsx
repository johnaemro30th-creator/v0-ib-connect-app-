"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BookingModal } from "@/components/booking-modal"
import { CreateChatButton } from "@/components/create-chat-button"
import { Star, DollarSign, Calendar, MapPin, GraduationCap, Award, Clock, MessageCircle } from "lucide-react"
import { format } from "date-fns"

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

interface Review {
  id: string
  rating: number
  comment?: string
  created_at: string
  reviewer: { full_name: string; profile_picture_url?: string } | null
  session: { title: string; subject: { name: string } } | null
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

interface TutorProfileProps {
  tutor: Tutor
  reviews: Review[]
  completedSessions: number
  currentUserId: string
}

export function TutorProfile({ tutor, reviews, completedSessions, currentUserId }: TutorProfileProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState<TutorSubject | null>(null)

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

  const averageRating = reviews.length > 0 ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0

  const handleBookSession = (subject: TutorSubject) => {
    setSelectedSubject(subject)
    setIsBookingOpen(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-6">
            <Avatar className="w-24 h-24 mx-auto md:mx-0">
              <AvatarImage src={tutor.profile_picture_url || "/placeholder.svg"} alt={tutor.full_name} />
              <AvatarFallback className="bg-blue-100 text-blue-700 text-2xl">
                {getInitials(tutor.full_name)}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{tutor.full_name}</h1>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-4">
                {tutor.school && (
                  <div className="flex items-center gap-1 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    {tutor.school}
                  </div>
                )}
                {tutor.grade_level && (
                  <div className="flex items-center gap-1 text-gray-600">
                    <GraduationCap className="w-4 h-4" />
                    Grade {tutor.grade_level}
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  <span className="font-medium">{averageRating.toFixed(1)}</span>
                  <span className="text-gray-600">({reviews.length} reviews)</span>
                </div>
              </div>

              {tutor.bio && <p className="text-gray-700 mb-4">{tutor.bio}</p>}

              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <Button onClick={() => setIsBookingOpen(true)} className="bg-blue-600 hover:bg-blue-700">
                  <Calendar className="w-4 h-4 mr-2" />
                  Book Session
                </Button>
                <CreateChatButton otherUserId={tutor.id} currentUserId={currentUserId} />
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:w-48">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{completedSessions}</div>
                <div className="text-sm text-gray-600">Sessions Completed</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-gray-900">{tutor.tutor_subjects.length}</div>
                <div className="text-sm text-gray-600">Subjects Teaching</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Content Tabs */}
      <Tabs defaultValue="subjects" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="subjects">Subjects</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
          <TabsTrigger value="availability">Availability</TabsTrigger>
        </TabsList>

        <TabsContent value="subjects">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tutor.tutor_subjects.map((tutorSubject) => (
              <Card key={tutorSubject.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{tutorSubject.subject.name}</CardTitle>
                      <Badge className={getCategoryColor(tutorSubject.subject.category)} variant="secondary">
                        {tutorSubject.subject.category}
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-lg font-bold text-gray-900">
                        <DollarSign className="w-4 h-4" />
                        {tutorSubject.hourly_rate}/hr
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {tutorSubject.subject.description && (
                    <p className="text-sm text-gray-600">{tutorSubject.subject.description}</p>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium">
                        {getExperienceLabel(tutorSubject.experience_level)} Level
                      </span>
                    </div>
                  </div>

                  <Button onClick={() => handleBookSession(tutorSubject)} className="w-full">
                    Book Session - ${tutorSubject.hourly_rate}/hr
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="reviews">
          {reviews.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h3>
                <p className="text-gray-600">Be the first to book a session and leave a review!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarImage
                          src={review.reviewer?.profile_picture_url || "/placeholder.svg"}
                          alt={review.reviewer?.full_name}
                        />
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {review.reviewer ? getInitials(review.reviewer.full_name) : "?"}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-medium text-gray-900">{review.reviewer?.full_name}</h4>
                            {review.session && (
                              <p className="text-sm text-gray-600">
                                {review.session.title} - {review.session.subject.name}
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-4 h-4 ${
                                    star <= review.rating ? "text-yellow-400 fill-current" : "text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">
                              {format(new Date(review.created_at), "MMM d, yyyy")}
                            </span>
                          </div>
                        </div>

                        {review.comment && <p className="text-gray-700">{review.comment}</p>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="availability">
          <Card>
            <CardHeader>
              <CardTitle>Availability</CardTitle>
              <CardDescription>When this tutor is available for sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Availability coming soon</h3>
                <p className="text-gray-600 mb-4">
                  Contact the tutor directly to discuss available times for your session.
                </p>
                <Button variant="outline" className="bg-transparent">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        tutor={tutor}
        selectedSubject={selectedSubject}
        currentUserId={currentUserId}
      />
    </div>
  )
}
