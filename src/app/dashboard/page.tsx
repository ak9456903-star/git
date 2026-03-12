
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Type, Hash, ArrowRight } from "lucide-react";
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <QuickToolCard 
          href="/dashboard/ideas"
          icon={<Zap className="h-6 w-6" />}
          title="Viral Ideas"
          description="Brainstorm trending content concepts."
          color="primary"
        />
        <QuickToolCard 
          href="/dashboard/captions"
          icon={<Type className="h-6 w-6" />}
          title="Captions"
          description="Generate catchy text for your videos."
          color="accent"
        />
        <QuickToolCard 
          href="/dashboard/hashtags"
          icon={<Hash className="h-6 w-6" />}
          title="Hashtags"
          description="Find the best tags for discoverability."
          color="primary"
        />
      </div>

      <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 glass-card">
        <CardHeader>
          <CardTitle className="font-headline">Pro Tip</CardTitle>
          <CardDescription className="font-body text-foreground/80">
            Combine a viral hook with 15-20 relevant hashtags for the best results on TikTok and Instagram Reels.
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
          <CardTitle className="font-headline flex items-center justify-between">
            {title}
            <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
          </CardTitle>
          <CardDescription className="font-body">{description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
