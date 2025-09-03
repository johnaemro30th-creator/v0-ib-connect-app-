import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Plus, DollarSign } from "lucide-react"
import Link from "next/link"

interface TutorSubject {
  id: string
  experience_level: number
  hourly_rate: number
  subject: {
    name: string
    category: string
  }
}

interface TutorStatsProps {
  tutorSubjects: TutorSubject[]
}

export function TutorStats({ tutorSubjects }: TutorStatsProps) {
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
    <div className="space-y-6">
      {/* Teaching Subjects */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Teaching Subjects</CardTitle>
            <CardDescription>Subjects you're currently offering tutoring for</CardDescription>
          </div>
          <Link href="/dashboard/subjects">
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Subject
            </Button>
          </Link>
        </CardHeader>
        <CardContent>
          {tutorSubjects.length === 0 ? (
            <div className="text-center py-8">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No subjects added yet</h3>
              <p className="text-gray-600 mb-4">
                Add the IB subjects you'd like to tutor to start receiving booking requests.
              </p>
              <Link href="/dashboard/subjects">
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Subject
                </Button>
              </Link>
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
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <DollarSign className="w-4 h-4" />
                        {tutorSubject.hourly_rate}/hr
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Experience: {getExperienceLabel(tutorSubject.experience_level)}
                    </div>
                    <Button size="sm" variant="outline">
                      Edit
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Earnings Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">$0</div>
            <p className="text-sm text-gray-600 mt-1">0 sessions completed</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Earnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">$0</div>
            <p className="text-sm text-gray-600 mt-1">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Avg. Hourly Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              $
              {tutorSubjects.length > 0
                ? Math.round(tutorSubjects.reduce((sum, s) => sum + s.hourly_rate, 0) / tutorSubjects.length)
                : 0}
            </div>
            <p className="text-sm text-gray-600 mt-1">Across all subjects</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
