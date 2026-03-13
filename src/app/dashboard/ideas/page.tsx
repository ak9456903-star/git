
"use client";

import { useState, useRef, useEffect } from "react";
import { generateViralVideoIdeas } from "@/ai/flows/generate-viral-video-ideas-flow";
import { useAuth } from "@/hooks/use-auth";
import { saveToHistory } from "@/lib/history-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Loader2, Send, Sparkles, User, Bot, Mic, MicOff } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

interface Message {
  role: 'user' | 'ai';
  content: string;
}

export default function IdeasPage() {
  const { user } = useAuth();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const { toast } = useToast();
  const scrollRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('WebkitSpeechRecognition' in window || 'speechRecognition' in window)) {
      const SpeechRecognition = (window as any).WebkitSpeechRecognition || (window as any).speechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsListening(false);
      };

      recognitionRef.current.onerror = () => {
        setIsListening(false);
        toast({
          variant: "destructive",
          title: "Voice Error",
          description: "Could not recognize speech. Please try again.",
        });
      };
    }
  }, [toast]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      if (!recognitionRef.current) {
        toast({
          variant: "destructive",
          description: "Speech recognition is not supported in this browser.",
        });
        return;
      }
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const result = await generateViralVideoIdeas({ topic: userMessage });
      setMessages(prev => [...prev, { role: 'ai', content: result.response }]);
      
      if (user) {
        await saveToHistory(user.uid, 'idea', userMessage, result.response);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Error",
        description: "Failed to connect to Gemini. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-primary/10 border border-primary/20">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-xl font-headline font-bold">SmartAI Assistant</h1>
        </div>
      </div>

      <Card className="flex-1 bg-card/30 border-border/50 backdrop-blur-sm overflow-hidden flex flex-col">
        <ScrollArea ref={scrollRef} className="flex-1 p-4 md:p-6">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center py-20 text-center space-y-6">
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full animate-pulse" />
                <Bot className="h-16 w-16 text-primary relative z-10" />
              </div>
              <div className="space-y-2 max-w-sm relative z-10">
                <h2 className="text-2xl font-headline font-bold">SmartAI Chat</h2>
                <p className="text-muted-foreground font-body">
                  Ask me anything about your creative journey, viral strategies, or use your voice to command me.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md pt-4">
                <QuickPromptCard text="Help me fix my engagement" onClick={() => setInput("Help me fix my engagement")} />
                <QuickPromptCard text="Plan a 30-day content calendar" onClick={() => setInput("Plan a 30-day content calendar")} />
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((msg, i) => (
                <div key={i} className={cn(
                  "flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
                  msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}>
                  <div className={cn(
                    "h-8 w-8 rounded-full flex items-center justify-center shrink-0 border",
                    msg.role === 'user' ? "bg-accent/10 border-accent/20" : "bg-primary/10 border-primary/20"
                  )}>
                    {msg.role === 'user' ? <User className="h-4 w-4 text-accent" /> : <Bot className="h-4 w-4 text-primary" />}
                  </div>
                  <div className={cn(
                    "group relative max-w-[85%] rounded-2xl p-4 font-body text-sm md:text-base leading-relaxed whitespace-pre-wrap",
                    msg.role === 'user' 
                      ? "bg-accent/20 text-foreground border border-accent/20 rounded-tr-none" 
                      : "bg-muted/50 text-foreground border border-border/50 rounded-tl-none"
                  )}>
                    {msg.content}
                    {msg.role === 'ai' && (
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <CopyButton text={msg.content} className="h-8 w-8" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-4 animate-pulse">
                  <div className="h-8 w-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                  <div className="bg-muted/50 rounded-2xl p-4 rounded-tl-none border border-border/50 w-24 flex items-center justify-center">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  </div>
                </div>
              )}
            </div>
          )}
        </ScrollArea>

        <div className="p-4 border-t border-border/50 bg-background/50">
          <form onSubmit={handleGenerate} className="relative max-w-3xl mx-auto flex gap-2">
            <div className="relative flex-1">
              <Input 
                placeholder={isListening ? "Listening..." : "Ask your assistant..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="h-14 pr-12 pl-6 rounded-full bg-card border-border/50 focus-visible:ring-primary/50 text-base shadow-lg"
                disabled={loading}
              />
              <Button 
                type="button"
                onClick={toggleListening}
                variant="ghost"
                size="icon"
                className={cn(
                  "absolute right-2 top-2 h-10 w-10 rounded-full",
                  isListening ? "text-red-500 bg-red-500/10 animate-pulse" : "text-muted-foreground"
                )}
              >
                {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </Button>
            </div>
            <Button 
              type="submit" 
              size="icon"
              disabled={loading || !input.trim()}
              className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 glow-purple shrink-0"
            >
              {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Send className="h-6 w-6" />}
            </Button>
          </form>
          <p className="text-[10px] text-center text-muted-foreground mt-2 font-body">
            SmartAI Assistant powered by Google Gemini.
          </p>
        </div>
      </Card>
    </div>
  );
}

function QuickPromptCard({ text, onClick }: { text: string; onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="p-3 text-left text-xs font-body border border-border/50 rounded-xl hover:bg-primary/5 hover:border-primary/30 transition-all group flex items-center justify-between"
    >
      <span className="text-muted-foreground group-hover:text-foreground transition-colors">{text}</span>
      <Zap className="h-3 w-3 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
  );
}
