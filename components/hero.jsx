"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative w-full pt-36 md:pt-48 pb-20 overflow-hidden bg-black  text-white">
      {/* Decorative gradient orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-1/4 h-64 w-64 rounded-full bg-purple-600/30 blur-3xl animate-pulse" />
        <div className="absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-blue-500/30 blur-3xl animate-pulse" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 flex flex-col items-center text-center space-y-8 relative z-10">
        <div className="space-y-6">
          <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold  text-white animate-gradient bg-clip-text text-transparent">
            AI Guidance for 
            <br />
          Real-World Career Success
          </h1>
          <p className="mx-auto max-w-[650px]">
            Advance your career with personalized guidance, interview prep, and
            AI-powered tools designed to unlock your job success.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/dashboard">
            <Button
              size="lg"
              className="px-10 py-6 text-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:opacity-90 transition-all shadow-lg shadow-purple-500/30"
            >
              Get Started
            </Button>
          </Link>
        
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
