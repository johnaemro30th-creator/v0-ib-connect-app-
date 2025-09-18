"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  BookOpen,
  Users,
  MessageCircle,
  Star,
  ArrowRight,
  Search,
  Shield,
  Clock,
  FileText,
  Send,
  Paperclip,
} from "lucide-react"
import { useState } from "react"

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const samplePeers = [
    { name: "Sarah Chen", subjects: ["Math HL", "Physics HL"], grade: "DP2", availability: "Available now" },
    { name: "Alex Rodriguez", subjects: ["Chemistry HL", "Biology SL"], grade: "DP1", availability: "Online in 2h" },
    { name: "Emma Thompson", subjects: ["English A HL", "History HL"], grade: "DP2", availability: "Available now" },
  ]

  const sampleTutors = [
    {
      name: "Michael Park",
      subject: "Mathematics HL",
      qualifications: "IB Graduate 2023",
      rating: "4.9",
      reviews: "127",
      availability: "Available today",
      verified: true,
    },
    {
      name: "Lisa Wang",
      subject: "Chemistry HL",
      qualifications: "IB Graduate 2022",
      rating: "4.8",
      reviews: "89",
      availability: "Available now",
      verified: true,
    },
    {
      name: "David Kim",
      subject: "Physics HL",
      qualifications: "IB Graduate 2023",
      rating: "5.0",
      reviews: "156",
      availability: "Available tomorrow",
      verified: true,
    },
  ]

  const ibSubjects = {
    "Group 1: Studies in Language and Literature": ["English A HL/SL", "Literature HL/SL", "Language A HL/SL"],
    "Group 2: Language Acquisition": ["Spanish B HL/SL", "French B HL/SL", "German B HL/SL", "Mandarin B HL/SL"],
    "Group 3: Individuals & Societies": [
      "History HL/SL",
      "Geography HL/SL",
      "Economics HL/SL",
      "Psychology HL/SL",
      "Business Management HL/SL",
    ],
    "Group 4: Sciences": ["Biology HL/SL", "Chemistry HL/SL", "Physics HL/SL", "Environmental Systems HL/SL"],
    "Group 5: Mathematics": ["Mathematics AA HL", "Mathematics AA SL", "Mathematics AI HL", "Mathematics AI SL"],
    "Group 6: The Arts": ["Visual Arts HL/SL", "Music HL/SL", "Theatre HL/SL", "Film HL/SL"],
    "Core Components": ["Theory of Knowledge (TOK)", "Extended Essay (EE)", "Creativity, Activity, Service (CAS)"],
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">IB Connect</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge className="mb-6 bg-blue-100 text-blue-700 border-blue-200">Trusted by IB Students Worldwide</Badge>
          <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">
            Excel in Your IB Journey with <span className="text-blue-600">Peer Tutoring</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 text-pretty max-w-2xl mx-auto">
            Connect with high-achieving IB students who understand your challenges. Get personalized help, share
            knowledge, and succeed together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                Start Learning Today
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/auth/sign-up?role=tutor">
              <Button
                size="lg"
                variant="outline"
                className="border-blue-200 text-blue-700 hover:bg-blue-50 px-8 bg-transparent"
              >
                Become a Tutor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose IB Connect?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Built specifically for IB students, by IB students who understand the unique challenges of the program.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Dialog>
              <DialogTrigger asChild>
                <Card className="border-gray-200 hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="text-center pb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Users className="w-6 h-6 text-blue-600" />
                    </div>
                    <CardTitle className="text-lg">Peer-to-Peer Learning</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      Learn from students who recently mastered the same concepts you're studying.
                    </CardDescription>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    Peer-to-Peer Learning
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <p className="text-gray-600">
                    Connect with IB peers who have recently mastered the same topics you're struggling with. Our peer
                    mentors understand exactly what you're going through because they've been there too.
                  </p>

                  <div className="relative">
                    <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search by subject or topic..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Available Peer Mentors</h4>
                    {samplePeers.map((peer, index) => (
                      <Card key={index} className="border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h5 className="font-semibold text-gray-900">{peer.name}</h5>
                              <p className="text-sm text-gray-600">Subjects: {peer.subjects.join(", ")}</p>
                              <p className="text-sm text-blue-600 font-medium">Grade: {peer.grade}</p>
                            </div>
                            <div className="text-right">
                              <Badge variant="outline" className="text-green-600 border-green-200">
                                {peer.availability}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Button
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={() => {
                      // Placeholder for peer mentor search functionality
                      alert("No available peer mentors at this time.")
                    }}
                  >
                    Find a Peer Mentor
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Card className="border-gray-200 hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="text-center pb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="w-6 h-6 text-green-600" />
                    </div>
                    <CardTitle className="text-lg">All IB Subjects</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      From Math HL to Theory of Knowledge - find help for every IB subject.
                    </CardDescription>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-green-600" />
                    All IB Subjects
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <p className="text-gray-600">
                    Get expert help across all IB subject groups. Our tutors specialize in specific subjects and
                    understand the unique requirements of both SL and HL levels.
                  </p>

                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="outline">SL Level</Badge>
                    <Badge variant="outline">HL Level</Badge>
                    <Badge variant="outline">Exam Resources</Badge>
                    <Badge variant="outline">Study Notes</Badge>
                  </div>

                  <div className="space-y-4">
                    {Object.entries(ibSubjects).map(([group, subjects]) => (
                      <div key={group}>
                        <h4 className="font-semibold text-gray-900 mb-2">{group}</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {subjects.map((subject, index) => (
                            <Card
                              key={index}
                              className="border-gray-200 hover:border-green-300 cursor-pointer transition-colors"
                            >
                              <CardContent className="p-3">
                                <p className="text-sm text-gray-700">{subject}</p>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button
                    className="w-full bg-green-600 hover:bg-green-700"
                    onClick={() => {
                      // Placeholder for subjects exploration
                      alert("No additional subjects available.")
                    }}
                  >
                    Explore Subjects
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Card className="border-gray-200 hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="text-center pb-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <MessageCircle className="w-6 h-6 text-purple-600" />
                    </div>
                    <CardTitle className="text-lg">Real-time Chat</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      Instant messaging and file sharing to get help exactly when you need it.
                    </CardDescription>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <MessageCircle className="w-5 h-5 text-purple-600" />
                    Real-time Chat
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <p className="text-gray-600">
                    Get instant help through our real-time chat system. Share files, ask questions, and collaborate with
                    tutors and peers in both one-on-one and group conversations.
                  </p>

                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <h4 className="font-semibold text-gray-900">Chat Preview</h4>
                    <div className="space-y-2">
                      <div className="flex justify-start">
                        <div className="bg-white rounded-lg p-3 max-w-xs shadow-sm">
                          <p className="text-sm">Hi! I'm struggling with calculus derivatives. Can you help?</p>
                          <p className="text-xs text-gray-500 mt-1">You • 2:30 PM</p>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <div className="bg-purple-600 text-white rounded-lg p-3 max-w-xs">
                          <p className="text-sm">
                            Of course! Let me share some notes and we can work through examples together.
                          </p>
                          <p className="text-xs text-purple-200 mt-1">Sarah • 2:32 PM</p>
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <div className="bg-purple-600 text-white rounded-lg p-3 max-w-xs flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          <span className="text-sm">Calculus_Notes.pdf</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pt-2 border-t">
                      <Input placeholder="Type your message..." className="flex-1" />
                      <Button size="sm" variant="outline">
                        <Paperclip className="w-4 h-4" />
                      </Button>
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-gray-900">Features</h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Instant messaging with typing indicators</li>
                      <li>• File sharing for notes, essays, and past papers</li>
                      <li>• One-on-one and group chat options</li>
                      <li>• Screen sharing for live problem solving</li>
                    </ul>
                  </div>

                  <Button
                    className="w-full bg-purple-600 hover:bg-purple-700"
                    onClick={() => {
                      // Placeholder for chat functionality
                      alert("No available chats.")
                    }}
                  >
                    Start a Chat
                  </Button>
                </div>
              </DialogContent>
            </Dialog>

            <Dialog>
              <DialogTrigger asChild>
                <Card className="border-gray-200 hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader className="text-center pb-4">
                    <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Star className="w-6 h-6 text-orange-600" />
                    </div>
                    <CardTitle className="text-lg">Verified Tutors</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      All tutors are verified IB students with proven academic excellence.
                    </CardDescription>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-orange-600" />
                    Verified Tutors
                  </DialogTitle>
                </DialogHeader>
                <div className="space-y-6">
                  <p className="text-gray-600">
                    Our tutors are verified IB graduates who scored 6 or 7 in the subjects they teach. Each tutor goes
                    through a rigorous verification process to ensure quality education.
                  </p>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Featured Verified Tutors</h4>
                    {sampleTutors.map((tutor, index) => (
                      <Card key={index} className="border-gray-200">
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h5 className="font-semibold text-gray-900">{tutor.name}</h5>
                                <Shield className="w-4 h-4 text-green-600" />
                              </div>
                              <p className="text-sm text-gray-600">{tutor.subject}</p>
                              <p className="text-sm text-gray-500">{tutor.qualifications}</p>
                              <div className="flex items-center gap-4 mt-2">
                                <div className="flex items-center gap-1">
                                  <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                  <span className="text-sm font-medium">{tutor.rating}</span>
                                  <span className="text-sm text-gray-500">({tutor.reviews} reviews)</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right">
                              <Badge variant="outline" className="text-green-600 border-green-200 mb-2">
                                <Clock className="w-3 h-3 mr-1" />
                                {tutor.availability}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <div className="bg-orange-50 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-orange-600" />
                      Verification Process
                    </h4>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• IB Diploma verification with subject scores</li>
                      <li>• Academic transcript review</li>
                      <li>• Teaching demonstration and interview</li>
                      <li>• Background check and references</li>
                    </ul>
                  </div>

                  <Button
                    className="w-full bg-orange-600 hover:bg-orange-700"
                    onClick={() => {
                      // Placeholder for verified tutors
                      alert("No verified tutors yet.")
                    }}
                  >
                    Browse Verified Tutors
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-gray-600">Get started in just a few simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sign Up</h3>
              <p className="text-gray-600">
                Create your profile and tell us about your IB subjects and academic goals.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Find a Tutor</h3>
              <p className="text-gray-600">Browse verified tutors by subject, availability, and student ratings.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Start Learning</h3>
              <p className="text-gray-600">Book sessions, chat in real-time, and achieve your IB goals together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-blue-600">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Excel in Your IB Studies?</h2>
          <p className="text-blue-100 mb-8 text-lg">
            Join thousands of IB students who are already achieving their academic goals with peer tutoring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8">
                Get Started Free
              </Button>
            </Link>
            <Link href="/auth/sign-up?role=tutor">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8 bg-transparent"
              >
                Become a Tutor
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">IB Connect</span>
              </div>
              <p className="text-gray-400">
                Empowering IB students through peer-to-peer learning and academic collaboration.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Platform</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/auth/sign-up" className="hover:text-white">
                    Find Tutors
                  </Link>
                </li>
                <li>
                  <Link href="/auth/sign-up?role=tutor" className="hover:text-white">
                    Become a Tutor
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    How It Works
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Subjects</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="hover:text-white">
                    Mathematics
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Sciences
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Languages
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Humanities
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Support</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="hover:text-white">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-white">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 IB Connect. All rights reserved. Built for IB students, by IB students.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
