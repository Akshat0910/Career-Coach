import React from "react";
import { Button } from "./ui/button";
import {
  PenBox,
  LayoutDashboard,
  FileText,
  GraduationCap,
  ChevronDown,
  StarsIcon,
} from "lucide-react";
import Link from "next/link";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { checkUser } from "@/lib/checkUser";

export default async function Header() {
  await checkUser();

  return (
    <header className="fixed top-0 w-full border-b border-neutral-800 bg-gradient-to-r from-black via-zinc-900 to-black backdrop-blur-md z-50">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <Image
            src={"/Gemini_Generated_Image_y6r2cdy6r2cdy6r2.png"}
            alt="Sensai Logo"
            width={200}
            height={60}
            className="h-10 w-auto rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
          />
          
        </Link>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 md:space-x-4">
          <SignedIn>
            {/* Dashboard Button */}
            <Link href="/dashboard">
              <Button
                variant="outline"
                className="hidden md:inline-flex items-center gap-2 bg-black border-neutral-700 text-neutral-100 hover:bg-neutral-800 hover:text-white transition-all"
              >
                <LayoutDashboard className="h-4 w-4" />
                Industry Insights
              </Button>
              <Button
                variant="ghost"
                className="md:hidden w-10 h-10 p-0 text-neutral-300 hover:text-white hover:bg-neutral-800 transition-all"
              >
                <LayoutDashboard className="h-4 w-4" />
              </Button>
            </Link>

            {/* Growth Tools Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="flex items-center gap-2 bg-neutral-800 text-white hover:bg-neutral-700 transition-all">
                  <StarsIcon className="h-4 w-4 text-yellow-400" />
                  <span className="hidden md:block font-medium">
                    Growth Tools
                  </span>
                  <ChevronDown className="h-4 w-4 opacity-80" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-52 rounded-xl border border-neutral-700 bg-zinc-900/95 backdrop-blur-md shadow-xl"
              >
                <DropdownMenuItem asChild>
                  <Link
                    href="/resume"
                    className="flex items-center gap-2 text-neutral-200 hover:text-white hover:bg-neutral-800 rounded-lg px-2 py-2"
                  >
                    <FileText className="h-4 w-4 text-blue-400" />
                    Build Resume
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/ai-cover-letter"
                    className="flex items-center gap-2 text-neutral-200 hover:text-white hover:bg-neutral-800 rounded-lg px-2 py-2"
                  >
                    <PenBox className="h-4 w-4 text-pink-400" />
                    Cover Letter
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link
                    href="/interview"
                    className="flex items-center gap-2 text-neutral-200 hover:text-white hover:bg-neutral-800 rounded-lg px-2 py-2"
                  >
                    <GraduationCap className="h-4 w-4 text-green-400" />
                    Interview Prep
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SignedIn>

          <SignedOut>
            <SignInButton>
              <Button
                variant="outline"
                className="border-neutral-700 text-neutral-100 hover:bg-neutral-800 hover:text-white transition-all"
              >
                Sign In
              </Button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10 ring-2 ring-neutral-700 hover:ring-yellow-400 transition-all",
                  userButtonPopoverCard: "shadow-2xl border border-neutral-700 bg-zinc-900/95",
                  userPreviewMainIdentifier: "font-semibold text-neutral-200",
                },
              }}
              afterSignOutUrl="/"
            />
          </SignedIn>
        </div>
      </nav>
    </header>
  );
}
