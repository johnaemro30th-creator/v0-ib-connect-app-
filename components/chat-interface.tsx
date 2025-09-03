"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { createClient } from "@/lib/supabase/client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Send, Paperclip, ArrowLeft, Phone, Video, MoreVertical } from "lucide-react"
import Link from "next/link"
import { format, isToday, isYesterday } from "date-fns"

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
  file_url?: string
  sender: Profile
}

interface ChatRoom {
  id: string
  participant_1_id: string
  participant_2_id: string
}

interface ChatInterfaceProps {
  chatRoom: ChatRoom
  messages: Message[]
  currentUser: Profile
  otherParticipant: Profile
}

export function ChatInterface({
  chatRoom,
  messages: initialMessages,
  currentUser,
  otherParticipant,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const supabase = createClient()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Set up real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel(`chat-room-${chatRoom.id}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "messages",
          filter: `chat_room_id=eq.${chatRoom.id}`,
        },
        async (payload) => {
          // Get the full message with sender info
          const { data: newMessage } = await supabase
            .from("messages")
            .select(`
              *,
              sender:sender_id(id, full_name, profile_picture_url, role)
            `)
            .eq("id", payload.new.id)
            .single()

          if (newMessage) {
            setMessages((prev) => [...prev, newMessage])
          }
        },
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [chatRoom.id, supabase])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    setIsLoading(true)
    setError(null)

    try {
      const { error } = await supabase.from("messages").insert({
        chat_room_id: chatRoom.id,
        sender_id: currentUser.id,
        content: newMessage.trim(),
        message_type: "text",
      })

      if (error) throw error

      setNewMessage("")
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "Failed to send message")
    } finally {
      setIsLoading(false)
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  const formatMessageTime = (dateString: string) => {
    const date = new Date(dateString)
    if (isToday(date)) {
      return format(date, "HH:mm")
    }
    if (isYesterday(date)) {
      return `Yesterday ${format(date, "HH:mm")}`
    }
    return format(date, "MMM d, HH:mm")
  }

  const groupMessagesByDate = (messages: Message[]) => {
    const groups: { [key: string]: Message[] } = {}

    messages.forEach((message) => {
      const date = new Date(message.created_at)
      let dateKey: string

      if (isToday(date)) {
        dateKey = "Today"
      } else if (isYesterday(date)) {
        dateKey = "Yesterday"
      } else {
        dateKey = format(date, "MMMM d, yyyy")
      }

      if (!groups[dateKey]) {
        groups[dateKey] = []
      }
      groups[dateKey].push(message)
    })

    return groups
  }

  const messageGroups = groupMessagesByDate(messages)

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      {/* Chat Header */}
      <Card className="mb-4">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/messages">
                <Button variant="ghost" size="icon">
                  <ArrowLeft className="w-4 h-4" />
                </Button>
              </Link>

              <Avatar className="w-10 h-10">
                <AvatarImage
                  src={otherParticipant.profile_picture_url || "/placeholder.svg"}
                  alt={otherParticipant.full_name}
                />
                <AvatarFallback className="bg-blue-100 text-blue-700">
                  {getInitials(otherParticipant.full_name)}
                </AvatarFallback>
              </Avatar>

              <div>
                <CardTitle className="text-lg">{otherParticipant.full_name}</CardTitle>
                <Badge variant={otherParticipant.role === "tutor" ? "default" : "secondary"} className="text-xs">
                  {otherParticipant.role}
                </Badge>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Phone className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Video className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Messages Area */}
      <Card className="flex-1 flex flex-col">
        <CardContent className="flex-1 p-4 overflow-y-auto">
          <div className="space-y-6">
            {Object.entries(messageGroups).map(([dateKey, dateMessages]) => (
              <div key={dateKey}>
                {/* Date Separator */}
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">{dateKey}</div>
                </div>

                {/* Messages for this date */}
                <div className="space-y-3">
                  {dateMessages.map((message, index) => {
                    const isCurrentUser = message.sender_id === currentUser.id
                    const showAvatar =
                      index === 0 ||
                      dateMessages[index - 1].sender_id !== message.sender_id ||
                      new Date(message.created_at).getTime() - new Date(dateMessages[index - 1].created_at).getTime() >
                        300000 // 5 minutes

                    return (
                      <div
                        key={message.id}
                        className={`flex items-end gap-2 ${isCurrentUser ? "justify-end" : "justify-start"}`}
                      >
                        {!isCurrentUser && (
                          <Avatar className={`w-8 h-8 ${showAvatar ? "opacity-100" : "opacity-0"}`}>
                            <AvatarImage
                              src={message.sender.profile_picture_url || "/placeholder.svg"}
                              alt={message.sender.full_name}
                            />
                            <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">
                              {getInitials(message.sender.full_name)}
                            </AvatarFallback>
                          </Avatar>
                        )}

                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            isCurrentUser
                              ? "bg-blue-600 text-white"
                              : "bg-gray-100 text-gray-900 border border-gray-200"
                          }`}
                        >
                          {message.message_type === "text" ? (
                            <p className="text-sm">{message.content}</p>
                          ) : (
                            <div className="flex items-center gap-2">
                              <Paperclip className="w-4 h-4" />
                              <span className="text-sm">{message.message_type === "image" ? "Image" : "File"}</span>
                            </div>
                          )}

                          <div className={`text-xs mt-1 ${isCurrentUser ? "text-blue-100" : "text-gray-500"}`}>
                            {formatMessageTime(message.created_at)}
                          </div>
                        </div>

                        {isCurrentUser && (
                          <Avatar className={`w-8 h-8 ${showAvatar ? "opacity-100" : "opacity-0"}`}>
                            <AvatarImage
                              src={currentUser.profile_picture_url || "/placeholder.svg"}
                              alt={currentUser.full_name}
                            />
                            <AvatarFallback className="bg-blue-100 text-blue-700 text-xs">
                              {getInitials(currentUser.full_name)}
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
          <div ref={messagesEndRef} />
        </CardContent>

        {/* Message Input */}
        <div className="border-t p-4">
          {error && (
            <Alert className="mb-4 border-red-200 bg-red-50">
              <AlertDescription className="text-red-700">{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <Button type="button" variant="ghost" size="icon">
              <Paperclip className="w-4 h-4" />
            </Button>

            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1"
              disabled={isLoading}
            />

            <Button type="submit" disabled={isLoading || !newMessage.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  )
}
