
"use client";

import { useState } from "react";
import { generateViralVideoIdeas } from "@/ai/flows/generate-viral-video-ideas-flow";
import { useAuth } from "@/hooks/use-auth";
import { saveToHistory } from "@/lib/history-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, Loader2 } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { useToast } from "@/hooks/use-toast";

export default function IdeasPage() {
  const { user } = useAuth();
  const [topic, setTopic] = useState("");
  const [ideas, setIdeas] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    try {
      const result = await generateViralVideoIdeas({ topic });
      setIdeas(result.ideas);
      if (user) {
        await saveToHistory(user.uid, 'idea', topic, result.ideas);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Error",
        description: "Failed to generate ideas. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <Zap className="h-8 w-8 text-primary" />
          Viral Idea Generator
        </h1>
        <p className="text-muted-foreground font-body">Input your niche or topic to get viral-ready concepts.</p>
      </div>

      <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
        <CardContent className="pt-6">
          <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4">
            <Input 
              placeholder="e.g. Healthy breakfast recipes, Tech reviews..." 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="flex-1 bg-background/50 border-border/50"
              disabled={loading}
            />
            <Button type="submit" className="glow-purple font-semibold" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Ideas"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ideas.map((idea, index) => (
          <Card key={index} className="bg-card/30 border-border/50 hover:border-primary/30 transition-all group overflow-hidden">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 p-4">
              <div className="space-y-1 pr-8">
                <CardTitle className="text-base font-body font-medium leading-tight">
                  {idea}
                </CardTitle>
              </div>
              <CopyButton text={idea} />
            </CardHeader>
          </Card>
        ))}
      </div>

      {ideas.length === 0 && !loading && (
        <div className="text-center py-20 border-2 border-dashed border-border/30 rounded-3xl">
          <Zap className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground font-body italic">Your viral ideas will appear here.</p>
        </div>
      )}
    </div>
  );
}
