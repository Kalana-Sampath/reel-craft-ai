import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, Play } from "lucide-react"

export function SiteHeader() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-black/95 backdrop-blur-sm">
            <div className="container flex h-16 max-w-screen-2xl items-center mx-auto px-4 md:px-6">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                    <div className="rounded-lg bg-primary p-1">
                        <Play className="h-4 w-4 text-primary-foreground fill-primary-foreground" />
                    </div>
                    <span className="hidden font-bold sm:inline-block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        ReelCraftAI
                    </span>
                </Link>
                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-900 dark:text-white">
                    <Link href="#features" className="transition-colors hover:text-purple-600 dark:hover:text-purple-400">
                        Features
                    </Link>
                    <Link href="#pricing" className="transition-colors hover:text-purple-600 dark:hover:text-purple-400">
                        Pricing
                    </Link>
                    <Link href="#about" className="transition-colors hover:text-purple-600 dark:hover:text-purple-400">
                        About
                    </Link>
                </nav>
                <div className="flex flex-1 items-center justify-end space-x-4">
                    <nav className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm" className="hidden sm:flex">
                            Log in
                        </Button>
                        <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0">
                            Get Started
                        </Button>
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-5 w-5" />
                        </Button>
                    </nav>
                </div>
            </div>
        </header>
    )
}
