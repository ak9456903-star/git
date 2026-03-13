
"use client";

import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Bot, ImageIcon, Mic } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-12 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
      <div className="space-y-4 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
          <Sparkles className="h-4 w-4" />
          <span>SmartAI Assistant - Ai se sab kuch hoga</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight">
          Your Personal <span className="text-primary">AI Assistant</span>
        </h1>
        <p className="text-xl text-muted-foreground font-body max-w-lg mx-auto">
          The all-in-one assistant for chatting with Gemini, generating stunning images, and voice-powered productivity.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
        <Button asChild size="lg" className="px-12 h-14 text-lg font-semibold rounded-full glow-purple">
          <Link href="/dashboard">Launch Assistant</Link>
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
        <FeatureCard 
          icon={<Bot className="h-6 w-6 text-primary" />} 
          title="Intelligent Chat" 
          description="Powered by Gemini Pro for real-time, context-aware conversations and strategy."
        />
        <FeatureCard 
          icon={<Mic className="h-6 w-6 text-accent" />} 
          title="Voice Control" 
          description="Speak naturally to your assistant. Hands-free productivity with built-in voice-to-text."
        />
        <FeatureCard 
          icon={<ImageIcon className="h-6 w-6 text-primary" />} 
          title="Image Creator" 
          description="Generate stunning visuals from text prompts instantly using Imagen technology."
        />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors space-y-4 text-left glass-card">
      <div className="p-2 w-fit rounded-lg bg-background border border-border">
        {icon}
      </div>
      <h3 className="text-xl font-headline font-semibold">{title}</h3>
      <p className="text-muted-foreground font-body text-sm leading-relaxed">{description}</p>
    </div>
  );
}
