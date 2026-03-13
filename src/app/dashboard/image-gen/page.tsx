
"use client";

import { useState } from "react";
import { generateImage } from "@/ai/flows/generate-image-flow";
import { useAuth } from "@/hooks/use-auth";
import { saveToHistory } from "@/lib/history-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { ImageIcon, Loader2, Sparkles, Wand2, Download } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

export default function ImageGenPage() {
  const { user } = useAuth();
  const [prompt, setPrompt] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    setLoading(true);
    setImageUrl(null);

    try {
      const result = await generateImage({ prompt });
      setImageUrl(result.imageUrl);
      
      if (user) {
        await saveToHistory(user.uid, 'video', prompt, result.imageUrl); // Using video category for visuals
      }
      
      toast({
        title: "Image Ready!",
        description: "Your AI creation has been generated.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Error",
        description: "Failed to generate image. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `ai-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
            <ImageIcon className="h-6 w-6 text-primary" />
          </div>
          Imagen Creator
        </h1>
        <p className="text-muted-foreground font-body">Create stunning AI-generated images from your imagination.</p>
      </div>

      <Card className="bg-card/50 border-border/50 backdrop-blur-sm shadow-xl overflow-hidden">
        <CardContent className="p-6">
          <form onSubmit={handleGenerate} className="space-y-4">
            <div className="relative">
              <Input 
                placeholder="A futuristic Indian city with flying cars and neon lights..." 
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
                  Generating Art...
                </>
              ) : (
                <>
                  <Wand2 className="mr-2 h-5 w-5" />
                  Generate Image
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="relative group">
        {loading && (
          <div className="aspect-square w-full max-w-2xl mx-auto bg-muted/20 border-2 border-dashed border-border/30 rounded-3xl flex flex-col items-center justify-center space-y-4">
            <Loader2 className="h-12 w-12 text-primary animate-spin" />
            <p className="text-lg font-headline font-bold">Painting your vision...</p>
          </div>
        )}

        {imageUrl && !loading && (
          <div className="space-y-4 animate-in zoom-in-95 duration-500">
            <div className="relative aspect-square w-full max-w-2xl mx-auto overflow-hidden rounded-3xl border border-border/50 bg-black shadow-2xl">
              <img 
                src={imageUrl} 
                alt={prompt}
                className="w-full h-full object-cover"
              />
              <Button 
                onClick={handleDownload}
                className="absolute bottom-4 right-4 bg-background/20 backdrop-blur-md hover:bg-background/40 border-white/10"
                size="sm"
              >
                <Download className="h-4 w-4 mr-2" />
                Download PNG
              </Button>
            </div>
          </div>
        )}

        {!imageUrl && !loading && (
          <div className="aspect-square w-full max-w-2xl mx-auto bg-muted/10 border-2 border-dashed border-border/20 rounded-3xl flex flex-col items-center justify-center space-y-4 text-muted-foreground/30">
            <ImageIcon className="h-20 w-20" />
            <p className="text-xl font-headline font-bold">Your artwork will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
}
