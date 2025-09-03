"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Clock } from "lucide-react"
import Link from "next/link"
import { formatDistanceToNow } from "date-fns"

interface Profile {
  id: string
  full_name: string
  profile_picture_url?: string
  role: "learner" | "tutor"
}

interface Message {
  id: string
  content: string
  created_at: string
  sender_id: string
  message_type: "text" | "file" | "image"
}

interface ChatRoom {
  id: string
  created_at: string
  participant_1: Profile
  participant_2: Profile
  latestMessage?: Message
}

interface ChatRoomsListProps {
  chatRooms: ChatRoom[]
  currentUserId: string
}

export function ChatRoomsList({ chatRooms, currentUserId }: ChatRoomsListProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const getOtherParticipant = (room: ChatRoom) => {
    return room.participant_1.id === currentUserId ? room.participant_2 : room.participant_1
  }

  const getMessagePreview = (message: Message) => {
    switch (message.message_type) {
      case "file":
        return "📎 Shared a file"
      case "image":
        return "🖼️ Shared an image"
      default:
        return message.content.length > 50 ? `${message.content.substring(0, 50)}...` : message.content
    }
  }

  if (chatRooms.length === 0) {
    return (
      <Card>
        <CardContent className="text-center py-12">
          <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No conversations yet</h3>
          <p className="text-gray-600 mb-4">
            Start chatting by booking a session or messaging a tutor from their profile.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {chatRooms.map((room) => {
        const otherParticipant = getOtherParticipant(room)
        const isUnread = false // TODO: Implement unread message tracking

        return (
          <Link key={room.id} href={`/messages/${room.id}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage
                      src={otherParticipant.profile_picture_url || "/placeholder.svg"}
                      alt={otherParticipant.full_name}
                    />
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {getInitials(otherParticipant.full_name)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-medium ${isUnread ? "text-gray-900" : "text-gray-700"}`}>
                        {otherParticipant.full_name}
                      </h3>
                      <Badge variant={otherParticipant.role === "tutor" ? "default" : "secondary"} className="text-xs">
                        {otherParticipant.role}
                      </Badge>
                    </div>

                    {room.latestMessage ? (
                      <div className="flex items-center justify-between">
                        <p className={`text-sm truncate ${isUnread ? "font-medium text-gray-900" : "text-gray-600"}`}>
                          {room.latestMessage.sender_id === currentUserId && "You: "}
                          {getMessagePreview(room.latestMessage)}
                        </p>
                        <div className="flex items-center gap-1 text-xs text-gray-500 ml-2">
                          <Clock className="w-3 h-3" />
                          {formatDistanceToNow(new Date(room.latestMessage.created_at), { addSuffix: true })}
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">No messages yet</p>
                    )}
                  </div>

                  {isUnread && <div className="w-3 h-3 bg-blue-600 rounded-full"></div>}
                </div>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
