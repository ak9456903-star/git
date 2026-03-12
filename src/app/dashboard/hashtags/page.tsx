
"use client";

import { useState } from "react";
import { generateVideoHashtags } from "@/ai/flows/generate-video-hashtags-flow";
import { useAuth } from "@/hooks/use-auth";
import { saveToHistory } from "@/lib/history-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Hash, Loader2 } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

export default function HashtagsPage() {
  const { user } = useAuth();
  const [topic, setTopic] = useState("");
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    try {
      const result = await generateVideoHashtags({ topic });
      setHashtags(result.hashtags);
      if (user) {
        await saveToHistory(user.uid, 'hashtag', topic, result.hashtags);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Error",
        description: "Failed to generate hashtags. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const hashtagString = hashtags.join(" ");

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <Hash className="h-8 w-8 text-primary" />
          Hashtag Generator
        </h1>
        <p className="text-muted-foreground font-body">Find the best tags to boost your video's visibility.</p>
      </div>

      <Card className="bg-card/50 border-border/50 backdrop-blur-sm">
        <CardContent className="pt-6">
          <form onSubmit={handleGenerate} className="flex flex-col sm:flex-row gap-4">
            <Input 
              placeholder="Enter your video topic..." 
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
                "Find Hashtags"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {hashtags.length > 0 && (
        <Card className="bg-card/30 border-border/50 overflow-hidden animate-in zoom-in-95 duration-300">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-headline">Recommended Tags</CardTitle>
            <CopyButton text={hashtagString} />
          </CardHeader>
          <CardContent className="pb-8">
            <div className="flex flex-wrap gap-2">
              {hashtags.map((tag, index) => (
                <Badge key={index} variant="secondary" className="px-3 py-1 text-sm bg-primary/10 border-primary/20 text-primary hover:bg-primary/20 cursor-default transition-colors">
                  {tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {hashtags.length === 0 && !loading && (
        <div className="text-center py-20 border-2 border-dashed border-border/30 rounded-3xl">
          <Hash className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground font-body italic">Your trending hashtags will appear here.</p>
        </div>
      )}
    </div>
  );
}
