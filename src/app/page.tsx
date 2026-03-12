
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Hash, Type } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) return null;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center space-y-12 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background">
      <div className="space-y-4 max-w-2xl animate-in fade-in slide-in-from-bottom-4 duration-1000">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
          <Sparkles className="h-4 w-4" />
          <span>Go Viral with AI</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight">
          Local Earn <span className="text-primary italic">by video ai</span>
        </h1>
        <p className="text-xl text-muted-foreground font-body max-w-lg mx-auto">
          The all-in-one suite for creators to generate viral video ideas, catchy captions, and trending hashtags in seconds.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
        {user ? (
          <Button asChild size="lg" className="px-8 font-semibold rounded-full glow-purple">
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
        ) : (
          <>
            <Button asChild size="lg" className="px-8 font-semibold rounded-full glow-purple">
              <Link href="/signup">Get Started for Free</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="px-8 font-semibold rounded-full border-primary/20">
              <Link href="/login">Login</Link>
            </Button>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl mt-12 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
        <FeatureCard 
          icon={<Zap className="h-6 w-6 text-primary" />} 
          title="Viral Ideas" 
          description="Generate attention-grabbing hooks and concepts tailored to your niche."
        />
        <FeatureCard 
          icon={<Type className="h-6 w-6 text-accent" />} 
          title="Catchy Captions" 
          description="Engage your audience with captions that convert viewers into followers."
        />
        <FeatureCard 
          icon={<Hash className="h-6 w-6 text-primary" />} 
          title="Smart Hashtags" 
          description="Maximize reach with trending and topic-specific hashtag suggestions."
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
