import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard-header"
import { ChatRoomsList } from "@/components/chat-rooms-list"

export default async function MessagesPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  if (!profile) {
    redirect("/auth/login")
  }

  // Get chat rooms for this user
  const { data: chatRooms } = await supabase
    .from("chat_rooms")
    .select(`
      *,
      participant_1:participant_1_id(id, full_name, profile_picture_url, role),
      participant_2:participant_2_id(id, full_name, profile_picture_url, role),
      messages(
        id,
        content,
        created_at,
        sender_id,
        message_type
      )
    `)
    .or(`participant_1_id.eq.${profile.id},participant_2_id.eq.${profile.id}`)
    .order("created_at", { ascending: false })

  // Get the latest message for each room
  const roomsWithLatestMessage = await Promise.all(
    (chatRooms || []).map(async (room) => {
      const { data: latestMessage } = await supabase
        .from("messages")
        .select("*")
        .eq("chat_room_id", room.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .single()

      return {
        ...room,
        latestMessage,
      }
    }),
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader user={profile} />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
          <p className="text-gray-600">Chat with your tutors and students</p>
        </div>

        <ChatRoomsList chatRooms={roomsWithLatestMessage} currentUserId={profile.id} />
      </main>
    </div>
  )
}
