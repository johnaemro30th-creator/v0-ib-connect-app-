import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, MessageCircle } from "lucide-react"
import { format } from "date-fns"

interface Session {
  id: string
  title: string
  scheduled_at: string
  duration_minutes: number
  status: "pending" | "confirmed" | "completed" | "cancelled"
  learner: { full_name: string; profile_picture_url?: string } | null
  tutor: { full_name: string; profile_picture_url?: string } | null
  subject: { name: string } | null
}

interface RecentSessionsProps {
  sessions: Session[]
  userRole: "learner" | "tutor"
}

export function RecentSessions({ sessions, userRole }: RecentSessionsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-700"
      case "pending":
        return "bg-yellow-100 text-yellow-700"
      case "completed":
        return "bg-blue-100 text-blue-700"
      case "cancelled":
        return "bg-red-100 text-red-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  if (sessions.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Recent Sessions</CardTitle>
          <CardDescription>Your latest tutoring sessions will appear here</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No sessions yet</h3>
            <p className="text-gray-600 mb-4">
              {userRole === "tutor"
                ? "Students will book sessions with you soon!"
                : "Start by booking your first tutoring session"}
            </p>
            <Button>{userRole === "tutor" ? "Set Availability" : "Find a Tutor"}</Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Sessions</CardTitle>
        <CardDescription>Your latest tutoring sessions</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sessions.map((session) => {
            const otherUser = userRole === "tutor" ? session.learner : session.tutor

            return (
              <div
                key={session.id}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="w-10 h-10">
                    <AvatarImage
                      src={otherUser?.profile_picture_url || "/placeholder.svg"}
                      alt={otherUser?.full_name}
                    />
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {otherUser ? getInitials(otherUser.full_name) : "?"}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <h4 className="font-medium text-gray-900">{session.title}</h4>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {format(new Date(session.scheduled_at), "MMM d, yyyy")}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {session.duration_minutes} min
                      </span>
                      {session.subject && <span className="text-blue-600 font-medium">{session.subject.name}</span>}
                    </div>
                    {otherUser && <p className="text-sm text-gray-600 mt-1">with {otherUser.full_name}</p>}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge className={getStatusColor(session.status)}>{session.status}</Badge>

                  {session.status === "confirmed" && (
                    <Button size="sm" variant="outline">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Chat
                    </Button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
