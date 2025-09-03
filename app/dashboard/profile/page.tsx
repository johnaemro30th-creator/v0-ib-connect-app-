import { DashboardHeader } from "@/components/dashboard-header"
import { ProfileForm } from "@/components/profile-form"

export default async function ProfilePage() {
  const profile = {
    id: "user-1",
    full_name: "John Doe",
    email: "john@example.com",
    role: "learner" as const,
    bio: "IB student passionate about learning",
    school: "International School",
    grade_level: 11,
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile Settings</h1>
          <p className="text-gray-600">Manage your account information and preferences</p>
        </div>

        <ProfileForm profile={profile} />
      </main>
    </div>
  )
}
