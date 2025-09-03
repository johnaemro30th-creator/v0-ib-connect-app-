import { redirect, notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardHeader } from "@/components/dashboard-header"
import { ChatInterface } from "@/components/chat-interface"

export default async function ChatRoomPage({ params }: { params: Promise<{ roomId: string }> }) {
  const { roomId } = await params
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

  // Get chat room with participants
  const { data: chatRoom } = await supabase
    .from("chat_rooms")
    .select(`
      *,
      participant_1:participant_1_id(id, full_name, profile_picture_url, role),
      participant_2:participant_2_id(id, full_name, profile_picture_url, role)
    `)
    .eq("id", roomId)
    .single()

  if (!chatRoom) {
    notFound()
  }

  // Check if user is a participant
  const isParticipant = chatRoom.participant_1_id === profile.id || chatRoom.participant_2_id === profile.id

  if (!isParticipant) {
    redirect("/messages")
  }

  // Get messages for this room
  const { data: messages } = await supabase
    .from("messages")
    .select(`
      *,
      sender:sender_id(id, full_name, profile_picture_url)
    `)
    .eq("chat_room_id", roomId)
    .order("created_at", { ascending: true })

  const otherParticipant = chatRoom.participant_1_id === profile.id ? chatRoom.participant_2 : chatRoom.participant_1

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <DashboardHeader user={profile} />

      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <ChatInterface
          chatRoom={chatRoom}
          messages={messages || []}
          currentUser={profile}
          otherParticipant={otherParticipant}
        />
      </main>
    </div>
  )
}
