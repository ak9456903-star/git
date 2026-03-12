"use client";

import { useState } from "react";
import { generateViralVideoIdeas } from "@/ai/flows/generate-viral-video-ideas-flow";
import { useAuth } from "@/hooks/use-auth";
import { saveToHistory } from "@/lib/history-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Zap, Loader2, MessageSquare, Sparkles } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { useToast } from "@/hooks/use-toast";

export default function IdeasPage() {
  const { user } = useAuth();
  const [topic, setTopic] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    try {
      const result = await generateViralVideoIdeas({ topic });
      setResponse(result.response);
      if (user) {
        await saveToHistory(user.uid, 'idea', topic, result.response);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Error",
        description: "Failed to generate strategy. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <MessageSquare className="h-8 w-8 text-primary" />
          AI Video Strategist
        </h1>
        <p className="text-muted-foreground font-body">
          Viral idea me kya karo ki gemni se pura future jaise chat kar shake aur problem solve karo shake aur idea bhi puch shake
        </p>
      </div>

      <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
        <CardContent className="pt-6">
          <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4">
            <Input 
              placeholder="Ask for ideas, strategy, or solve a problem..." 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="flex-1 bg-background/50 border-border/50"
              disabled={loading}
            />
            <Button type="submit" className="glow-purple font-semibold" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Strategizing...
                </>
              ) : (
                "Chat with Gemini"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {response && (
        <Card className="bg-card/30 border-border/50 overflow-hidden animate-in zoom-in-95 duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-border/50">
            <div className="flex items-center gap-2 text-primary">
              <Sparkles className="h-5 w-5" />
              <CardTitle className="text-lg font-headline">Gemini's Strategy</CardTitle>
            </div>
            <CopyButton text={response} />
          </CardHeader>
          <CardContent className="p-6">
            <div className="prose prose-invert max-w-none">
              <p className="text-foreground font-body leading-relaxed whitespace-pre-wrap">
                {response}
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {!response && !loading && (
        <div className="text-center py-20 border-2 border-dashed border-border/30 rounded-3xl">
          <Sparkles className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground font-body italic">Ask your first question to Gemini.</p>
        </div>
      )}
    </div>
  );
}
