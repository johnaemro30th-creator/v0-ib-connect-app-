import { notFound } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard-header"
import { TutorProfile } from "@/components/tutor-profile"

export default async function TutorProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const currentUser = {
    id: "user-1",
    full_name: "John Doe",
    email: "john@example.com",
    role: "learner" as const,
    school: "International School",
    grade_level: 11,
  }

  const tutor = {
    id: id,
    full_name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "tutor" as const,
    bio: "Experienced IB tutor specializing in Mathematics and Physics",
    school: "International School",
    grade_level: 12,
    tutor_subjects: [
      {
        id: "ts-1",
        experience_level: 4,
        hourly_rate: 30,
        subject: { id: "1", name: "Mathematics HL", category: "Mathematics", description: "Advanced mathematics" },
      },
    ],
  }

  const reviews = [
    {
      id: "review-1",
      rating: 5,
      comment: "Excellent tutor! Very helpful and patient.",
      created_at: "2024-01-15T10:00:00Z",
      reviewer: { full_name: "Alice Smith", profile_picture_url: null },
      session: { title: "Math HL Session", subject: { name: "Mathematics HL" } },
    },
  ]

  const completedSessions = 15

  if (!tutor) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={currentUser} />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <TutorProfile
          tutor={tutor}
          reviews={reviews || []}
          completedSessions={completedSessions || 0}
          currentUserId={currentUser.id}
        />
      </main>
    </div>
  )
}
