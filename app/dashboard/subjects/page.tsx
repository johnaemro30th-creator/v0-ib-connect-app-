import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard-header"
import { SubjectManagement } from "@/components/subject-management"

export default async function SubjectsPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  if (!profile || profile.role !== "tutor") {
    redirect("/dashboard")
  }

  // Get all available subjects
  const { data: allSubjects } = await supabase.from("subjects").select("*").order("category", { ascending: true })

  // Get tutor's current subjects
  const { data: tutorSubjects } = await supabase
    .from("tutor_subjects")
    .select(`
      *,
      subject:subject_id(*)
    `)
    .eq("tutor_id", profile.id)

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Teaching Subjects</h1>
          <p className="text-gray-600">Add and manage the IB subjects you offer tutoring for</p>
        </div>

        <SubjectManagement allSubjects={allSubjects || []} tutorSubjects={tutorSubjects || []} tutorId={profile.id} />
      </main>
    </div>
  )
}
