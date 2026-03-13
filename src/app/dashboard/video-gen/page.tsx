
"use client";

import { useState } from "react";
import { generateVideoVeo } from "@/ai/flows/generate-video-veo-flow";
import { useAuth } from "@/hooks/use-auth";
import { saveToHistory } from "@/lib/history-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Video, Loader2, Sparkles, Wand2, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function VideoGenPage() {
  const { user } = useAuth();
  const [prompt, setPrompt] = useState("");
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setVideoUrl(null);

    try {
      const result = await generateVideoVeo({ prompt });
      setVideoUrl(result.videoDataUri);
      
      if (user) {
        await saveToHistory(user.uid, 'video', prompt, result.videoDataUri);
      }
      
      toast({
        title: "Video Ready!",
        description: "Your AI masterpiece has been generated.",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Generation Error",
        description: "Failed to generate video. Veo models have high demand, please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!videoUrl) return;
    const link = document.createElement('a');
    link.href = videoUrl;
    link.download = `ai-video-${Date.now()}.mp4`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
            <Video className="h-6 w-6 text-primary" />
          </div>
          Veo Video Creator
        </h1>
        <p className="text-muted-foreground font-body">Turn your text into cinematic AI-generated videos.</p>
      </div>

      <Card className="bg-card/50 border-border/50 backdrop-blur-sm shadow-xl overflow-hidden">
        <CardContent className="p-6">
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="relative">
              <Input 
                placeholder="A cinematic shot of a sunset over a digital city..." 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="h-16 pl-12 pr-4 rounded-2xl bg-background/50 border-border/50 focus-visible:ring-primary/50 text-lg shadow-inner"
                disabled={loading}
              />
              <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground/50" />
            </div>
            <Button 
              type="submit" 
              className="w-full h-14 rounded-2xl text-lg font-semibold glow-purple bg-primary hover:bg-primary/90" 
              disabled={loading || !prompt.trim()}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating Masterpiece (est. 1 min)...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-5 w-5" />
                  Generate Video
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="relative group">
        {loading && (
          <div className="aspect-video w-full bg-muted/20 border-2 border-dashed border-border/30 rounded-3xl flex flex-col items-center justify-center space-y-4">
            <div className="relative">
               <div className="absolute inset-0 bg-primary/20 blur-xl animate-pulse rounded-full" />
               <Loader2 className="h-12 w-12 text-primary animate-spin relative z-10" />
            </div>
            <div className="text-center">
              <p className="text-lg font-headline font-bold">Dreaming up your video...</p>
              <p className="text-sm text-muted-foreground font-body">This usually takes about 60 seconds.</p>
            </div>
          </div>
        )}

        {videoUrl && !loading && (
          <div className="space-y-4 animate-in zoom-in-95 duration-500">
            <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-border/50 bg-black shadow-2xl">
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className="w-full h-full object-contain"
              />
              <Button 
                onClick={handleDownload}
                className="absolute bottom-4 right-4 bg-background/20 backdrop-blur-md hover:bg-background/40 border-white/10"
                size="sm"
              >
                <Download className="h-4 w-4 mr-2" />
                Download MP4
              </Button>
            </div>
            <Card className="bg-primary/5 border-primary/20 border-dashed">
              <CardContent className="p-4 text-center">
                <p className="text-sm font-body text-primary/80 italic">
                  " {prompt} "
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {!videoUrl && !loading && (
          <div className="aspect-video w-full bg-muted/10 border-2 border-dashed border-border/20 rounded-3xl flex flex-col items-center justify-center space-y-4 text-muted-foreground/30">
            <Video className="h-20 w-20" />
            <p className="text-xl font-headline font-bold">Your masterpiece will appear here</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
        <div className="p-4 rounded-2xl bg-card border border-border/50 space-y-2">
          <h3 className="font-headline font-bold text-sm">Pro Prompt Tip</h3>
          <p className="text-xs text-muted-foreground font-body leading-relaxed">
            Be descriptive! Mention camera angles (e.g., "low angle"), lighting ("golden hour"), and styles ("cinematic anime style").
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-card border border-border/50 space-y-2">
          <h3 className="font-headline font-bold text-sm">Veo Capabilities</h3>
          <p className="text-xs text-muted-foreground font-body leading-relaxed">
            Veo 3.0 generates high-fidelity videos with better temporal consistency and creative adherence.
          </p>
        </div>
      </div>
    </div>
  );
}
