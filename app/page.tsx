import Link from "next/link"
import Image from "next/image"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Calendar, Clapperboard, Sparkles, TrendingUp, Zap } from "lucide-react"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32 bg-black text-white">
          <div className="absolute inset-0 bg-[#0a0a0a] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
          <div className="container relative z-10 px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-8 text-center">
              <Badge variant="outline" className="px-3 py-1 text-sm border-purple-500/50 text-purple-400 backdrop-blur-sm bg-purple-500/10">
                <Sparkles className="mr-2 h-3.5 w-3.5" />
                Now with AI Video Scheduling
              </Badge>
              <div className="space-y-4 max-w-4xl">
                <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                  Create & Schedule Viral Shorts with AI
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-400 md:text-xl/relaxed lg:text-2xl/relaxed">
                  Generative AI that creates engaging short-form videos for YouTube, Instagram, and TikTok.
                  Automate your entire workflow from idea to publishing.
                </p>
              </div>
              <div className="flex flex-col gap-3 min-[400px]:flex-row">
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 h-12 px-8 text-base">
                  Start Creating Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white h-12 px-8 text-base bg-transparent">
                  View Demo
                </Button>
              </div>

              <div className="relative mt-16 w-full max-w-5xl rounded-xl border border-gray-800 bg-gray-950/50 p-2 shadow-2xl backdrop-blur-xl lg:rounded-2xl lg:p-4">
                <div className="rounded-lg border border-gray-800 bg-black overflow-hidden shadow-md">
                  <Image
                    src="/dashboard-mockup.png"
                    alt="ReelCraftAI Dashboard"
                    width={1200}
                    height={675}
                    className="w-full h-auto object-cover"
                    priority
                  />
                </div>
                <div className="absolute -inset-1 z-[-1] rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 opacity-20 blur-xl transition-all duration-500 group-hover:opacity-40"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 bg-white dark:bg-black">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Supercharge Your Content Strategy</h2>
              <p className="max-w-[700px] text-neutral-500 md:text-xl/relaxed dark:text-neutral-400">
                Everything you need to dominate short-form video algorithms without showing your face.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card className="bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border-neutral-200 dark:border-neutral-800">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400">
                    <Zap className="h-6 w-6" />
                  </div>
                  <CardTitle>AI Video Generation</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Describe your idea in text, and Watch as our AI generates high-quality videos with voiceovers, subtitles, and stock footage instantly.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border-neutral-200 dark:border-neutral-800">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center mb-4 text-pink-600 dark:text-pink-400">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <CardTitle>Auto Scheduling</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Plan your content calendar for weeks in advance. ReelCraftAI automatically posts to your connected accounts at optimal times.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border-neutral-200 dark:border-neutral-800">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <CardTitle>Viral Optimization</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Our AI analyzes trending topics and sounds to help your content reach more viewers and increase engagement rates.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border-neutral-200 dark:border-neutral-800">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-4 text-orange-600 dark:text-orange-400">
                    <Clapperboard className="h-6 w-6" />
                  </div>
                  <CardTitle>Multi-Platform</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    One click publishes your shorts to YouTube Shorts, Instagram Reels, and TikTok simultaneously, maximizing your reach.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border-neutral-200 dark:border-neutral-800">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center mb-4 text-green-600 dark:text-green-400">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <CardTitle>Magic Editing</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    No video editing skills needed. The AI handles transitions, captioning, music synchronization, and visual effects for you.
                  </CardDescription>
                </CardContent>
              </Card>
              <Card className="bg-white/50 dark:bg-neutral-900/50 backdrop-blur-sm border-neutral-200 dark:border-neutral-800">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mb-4 text-indigo-600 dark:text-indigo-400">
                    <Zap className="h-6 w-6" />
                  </div>
                  <CardTitle>Smart Templates</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Choose from hundreds of proven viral templates. Just plug in your topic and let ReelCraftAI do the heavy lifting.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-black text-white relative overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-50"></div>
          <div className="absolute inset-0 bg-[#0a0a0a] bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(120,119,198,0.15),rgba(255,255,255,0))]"></div>
          <div className="container relative z-10 px-4 md:px-6 mx-auto text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl mb-6">
              Ready to Automate Your Growth?
            </h2>
            <p className="mx-auto max-w-[600px] text-gray-400 md:text-xl/relaxed mb-8">
              Join thousands of content creators who are saving hours every day with ReelCraftAI.
            </p>
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 rounded-full px-8 h-12 text-base font-semibold">
              Get Started for Free
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
