
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Type, Hash, ArrowRight, Video, ImageIcon, Bot } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-4xl font-headline font-bold">Hello, Creator!</h1>
        <p className="text-muted-foreground font-body">Ready to build your next viral masterpiece?</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <QuickToolCard 
          href="/dashboard/ideas"
          icon={<Bot className="h-6 w-6" />}
          title="SmartAI Chat"
          description="Your all-in-one viral strategist."
          color="primary"
        />
        <QuickToolCard 
          href="/dashboard/image-gen"
          icon={<ImageIcon className="h-6 w-6" />}
          title="AI Image Gen"
          description="Create visuals for your posts."
          color="accent"
        />
        <QuickToolCard 
          href="/dashboard/video-gen"
          icon={<Video className="h-6 w-6" />}
          title="Video Gen"
          description="Create AI videos from text."
          color="primary"
        />
        <QuickToolCard 
          href="/dashboard/captions"
          icon={<Type className="h-6 w-6" />}
          title="Captions"
          description="Generate catchy text hooks."
          color="accent"
        />
      </div>

      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 glass-card">
        <CardHeader>
          <CardTitle className="font-headline">Pro Tip</CardTitle>
          <CardDescription className="font-body text-foreground/80">
            Use the **SmartAI Chat** to brainstorm a strategy, then use **Image Gen** and **Video Gen** to create visuals. Finally, polish it with **Captions** for the perfect post!
          </CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}

function QuickToolCard({ href, icon, title, description, color }: { 
  href: string, 
  icon: React.ReactNode, 
  title: string, 
  description: string,
  color: 'primary' | 'accent'
}) {
  return (
    <Link href={href}>
      <Card className="hover:border-primary/50 transition-all group h-full bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <div className={`p-3 w-fit rounded-xl mb-2 ${color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'} border border-current/20`}>
            {icon}
          </div>
          <CardTitle className="font-headline flex items-center justify-between text-lg">
            {title}
            <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </CardTitle>
          <CardDescription className="font-body text-xs">{description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
