"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { useRouter } from "next/navigation"

interface CreateChatButtonProps {
  otherUserId: string
  currentUserId: string
  children?: React.ReactNode
}

export function CreateChatButton({ otherUserId, currentUserId, children }: CreateChatButtonProps) {
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleCreateChat = async () => {
    setIsLoading(true)

    try {
      // Simulate creating/finding chat room
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Navigate to placeholder chat room
      router.push(`/messages/chat-${otherUserId}`)
    } catch (error) {
      console.error("Error creating chat:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button onClick={handleCreateChat} disabled={isLoading} variant="outline" className="bg-transparent">
      <MessageCircle className="w-4 h-4 mr-2" />
      {children || (isLoading ? "Starting..." : "Message")}
    </Button>
  )
}
