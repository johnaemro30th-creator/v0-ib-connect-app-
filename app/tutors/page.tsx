import { DashboardHeader } from "@/components/dashboard-header"
import { TutorSearch } from "@/components/tutor-search"

export default async function TutorsPage() {
  const profile = {
    id: "user-1",
    full_name: "John Doe",
    email: "john@example.com",
    role: "learner" as const,
    school: "International School",
    grade_level: 11,
  }

  const subjects = [
    { id: "1", name: "Mathematics HL", category: "Mathematics" },
    { id: "2", name: "Physics HL", category: "Sciences" },
    { id: "3", name: "Chemistry SL", category: "Sciences" },
  ]

  const tutors = [
    {
      id: "tutor-1",
      full_name: "Sarah Johnson",
      email: "sarah@example.com",
      role: "tutor" as const,
      bio: "Experienced IB tutor specializing in Mathematics and Physics",
      school: "International School",
      grade_level: 12,
      tutor_subjects: [
        {
          id: "ts-1",
          experience_level: 3,
          hourly_rate: 25,
          subject: { id: "1", name: "Mathematics HL", category: "Mathematics" },
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Find a Tutor</h1>
          <p className="text-gray-600">Connect with experienced IB students who can help you succeed</p>
        </div>

        <TutorSearch tutors={tutors || []} subjects={subjects || []} currentUserId={profile.id} />
      </main>
    </div>
  )
}
