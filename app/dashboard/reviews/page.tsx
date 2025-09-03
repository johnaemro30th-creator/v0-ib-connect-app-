"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ReviewModal } from "@/components/review-modal"
import { Star, Calendar } from "lucide-react"
import { createBrowserClient } from "@supabase/ssr"
import { format } from "date-fns"

interface Review {
  id: string
  rating: number
  comment?: string
  created_at: string
  tutor: { full_name: string; profile_picture_url?: string } | null
  session: { title: string; subject: { name: string } } | null
}

interface PendingReview {
  id: string
  title: string
  scheduled_at: string
  tutor: { id: string; full_name: string; profile_picture_url?: string } | null
  subject: { name: string } | null
}

export default function ReviewsPage() {
  const [myReviews, setMyReviews] = useState<Review[]>([])
  const [pendingReviews, setPendingReviews] = useState<PendingReview[]>([])
  const [selectedSession, setSelectedSession] = useState<PendingReview | null>(null)
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false)
  const [currentUserId, setCurrentUserId] = useState<string>("")
  const [loading, setLoading] = useState(true)

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  )

  useEffect(() => {
    fetchUserAndReviews()
  }, [])

  const fetchUserAndReviews = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      if (!user) return

      setCurrentUserId(user.id)

      // Fetch user's submitted reviews
      const { data: reviews } = await supabase
        .from("reviews")
        .select(`
          id,
          rating,
          comment,
          created_at,
          tutor:profiles!reviews_tutor_id_fkey(full_name, profile_picture_url),
          session:sessions(title, subject:subjects(name))
        `)
        .eq("reviewer_id", user.id)
        .order("created_at", { ascending: false })

      // Fetch completed sessions without reviews
      const { data: sessions } = await supabase
        .from("sessions")
        .select(`
          id,
          title,
          scheduled_at,
          tutor:profiles!sessions_tutor_id_fkey(id, full_name, profile_picture_url),
          subject:subjects(name)
        `)
        .eq("learner_id", user.id)
        .eq("status", "completed")
        .order("scheduled_at", { ascending: false })

      setMyReviews(reviews || [])
      setPendingReviews(sessions || [])
    } catch (error) {
      console.error("Error fetching reviews:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleReviewSession = (session: PendingReview) => {
    setSelectedSession(session)
    setIsReviewModalOpen(true)
  }

  const handleReviewSubmitted = () => {
    fetchUserAndReviews()
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-32 bg-gray-200 rounded"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Reviews & Feedback</h1>
        <p className="text-gray-600">Manage your reviews and rate completed sessions</p>
      </div>

      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="pending">Pending Reviews ({pendingReviews.length})</TabsTrigger>
          <TabsTrigger value="submitted">My Reviews ({myReviews.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          {pendingReviews.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No pending reviews</h3>
                <p className="text-gray-600">Complete some sessions to leave reviews for your tutors!</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingReviews.map((session) => (
                <Card key={session.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-4">
                    <div className="flex items-start gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={session.tutor?.profile_picture_url || "/placeholder.svg"}
                          alt={session.tutor?.full_name}
                        />
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {session.tutor ? getInitials(session.tutor.full_name) : "?"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <CardTitle className="text-lg">{session.title}</CardTitle>
                        <CardDescription>
                          with {session.tutor?.full_name} • {session.subject?.name}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4" />
                      {format(new Date(session.scheduled_at), "MMM d, yyyy 'at' h:mm a")}
                    </div>

                    <Button
                      onClick={() => handleReviewSession(session)}
                      className="w-full bg-blue-600 hover:bg-blue-700"
                    >
                      <Star className="w-4 h-4 mr-2" />
                      Leave Review
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="submitted">
          {myReviews.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No reviews yet</h3>
                <p className="text-gray-600">Your submitted reviews will appear here</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {myReviews.map((review) => (
                <Card key={review.id}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={review.tutor?.profile_picture_url || "/placeholder.svg"}
                          alt={review.tutor?.full_name}
                        />
                        <AvatarFallback className="bg-blue-100 text-blue-700">
                          {review.tutor ? getInitials(review.tutor.full_name) : "?"}
                        </AvatarFallback>
                      </Avatar>

                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <h4 className="font-medium text-gray-900">{review.tutor?.full_name}</h4>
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
      </Tabs>

      {/* Review Modal */}
      {selectedSession && (
        <ReviewModal
          isOpen={isReviewModalOpen}
          onClose={() => setIsReviewModalOpen(false)}
          sessionId={selectedSession.id}
          tutorId={selectedSession.tutor?.id || ""}
          tutorName={selectedSession.tutor?.full_name || ""}
          subjectName={selectedSession.subject?.name || ""}
          currentUserId={currentUserId}
          onReviewSubmitted={handleReviewSubmitted}
        />
      )}
    </div>
  )
}
