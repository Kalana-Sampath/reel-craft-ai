import Link from "next/link"
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react"

export function SiteFooter() {
    return (
        <footer className="border-t-2 border-neutral-200 bg-white text-black">
            <div className="container px-4 py-12 md:px-6 md:py-16 lg:py-24 mx-auto">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
                    <div className="col-span-2 lg:col-span-2">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">ReelCraftAI</span>
                        </Link>
                        <p className="mt-4 text-sm text-black max-w-xs">
                            Automate your short video content creation and scheduling.
                            Dominate YouTube, Instagram, and TikTok with AI-generated reels.
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <Link href="#" className="text-neutral-500 hover:text-purple-600 dark:text-neutral-400 dark:hover:text-purple-400 font-medium transition-colors">
                                <Twitter className="h-5 w-5" />
                                <span className="sr-only">Twitter</span>
                            </Link>
                            <Link href="#" className="text-neutral-500 hover:text-purple-600 dark:text-neutral-400 dark:hover:text-purple-400 font-medium transition-colors">
                                <Instagram className="h-5 w-5" />
                                <span className="sr-only">Instagram</span>
                            </Link>
                            <Link href="#" className="text-neutral-500 hover:text-purple-600 dark:text-neutral-400 dark:hover:text-purple-400 font-medium transition-colors">
                                <Youtube className="h-5 w-5" />
                                <span className="sr-only">YouTube</span>
                            </Link>
                            <Link href="#" className="text-neutral-500 hover:text-purple-600 dark:text-neutral-400 dark:hover:text-purple-400 font-medium transition-colors">
                                <Linkedin className="h-5 w-5" />
                                <span className="sr-only">LinkedIn</span>
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium">Product</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Features
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Pricing
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Templates
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Showcase
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium">Company</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Blog
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Careers
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-sm font-medium">Legal</h3>
                        <ul className="mt-4 space-y-2 text-sm">
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Terms of Service
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-black hover:text-purple-600 font-medium transition-colors">
                                    Cookie Policy
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-8 md:flex-row text-sm text-black">
                    <p>© {new Date().getFullYear()} ReelCraftAI. All rights reserved.</p>
                    <div className="flex gap-4">
                        {/* Additional footer links/badges could go here */}
                    </div>
                </div>
            </div>
        </footer>
    )
}
