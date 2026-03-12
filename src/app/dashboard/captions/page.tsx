
"use client";

import { useState } from "react";
import { generateVideoCaption } from "@/ai/flows/generate-video-caption-flow";
import { useAuth } from "@/hooks/use-auth";
import { saveToHistory } from "@/lib/history-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Type, Loader2 } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { useToast } from "@/hooks/use-toast";

export default function CaptionsPage() {
  const { user } = useAuth();
  const [topic, setTopic] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    try {
      const result = await generateVideoCaption({ topic });
      setCaption(result.caption);
      if (user) {
        await saveToHistory(user.uid, 'caption', topic, result.caption);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Error",
        description: "Failed to generate caption. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <Type className="h-8 w-8 text-accent" />
          Caption Generator
        </h1>
        <p className="text-muted-foreground font-body">Create engaging captions that stop the scroll.</p>
      </div>

      <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
        <CardContent className="pt-6">
          <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4">
            <Input 
              placeholder="What is your video about?" 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="flex-1 bg-background/50 border-border/50"
              disabled={loading}
            />
            <Button type="submit" className="glow-blue bg-accent hover:bg-accent/90 font-semibold" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                "Generate Caption"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {caption && (
        <Card className="bg-card/30 border-border/50 overflow-hidden animate-in zoom-in-95 duration-300">
          <CardContent className="p-8 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <p className="text-xl font-body leading-relaxed whitespace-pre-wrap">
                {caption}
              </p>
              <CopyButton text={caption} className="h-12 w-12" />
            </div>
          </CardContent>
        </Card>
      )}

      {!caption && !loading && (
        <div className="text-center py-20 border-2 border-dashed border-border/30 rounded-3xl">
          <Type className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground font-body italic">Your catchy caption will appear here.</p>
        </div>
      )}
    </div>
  );
}
