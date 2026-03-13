
"use client";

import { useState, useRef, useEffect } from "react";
import { generateViralVideoIdeas } from "@/ai/flows/generate-viral-video-ideas-flow";
import { useAuth } from "@/hooks/use-auth";
import { saveToHistory } from "@/lib/history-service";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Loader2, Send, Bot, User, Mic, MicOff, Volume2 } from "lucide-react";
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
      };
    }
  }, []);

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

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      const viewport = scrollRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (viewport) {
        viewport.scrollTop = viewport.scrollHeight;
      }
    }
  }, [messages, loading]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const result = await generateViralVideoIdeas({ topic: userMessage });
      const aiResponse = result.response;
      setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
      
      if (user) {
        await saveToHistory(user.uid, 'idea', userMessage, aiResponse);
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Assistant Error",
        description: "Failed to reach Gemini. Please check your connection.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4 px-2">
        <h1 className="text-2xl font-headline font-bold flex items-center gap-2">
          <Bot className="h-6 w-6 text-primary" />
          SmartAI Assistant
        </h1>
      </div>

      <Card className="flex-1 bg-card/30 border-border/50 backdrop-blur-sm overflow-hidden flex flex-col shadow-2xl rounded-3xl">
        <ScrollArea ref={scrollRef} className="flex-1 p-4 md:p-8">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center py-20 text-center space-y-8">
              <div className="relative">
                <div className="absolute -inset-6 bg-primary/20 blur-3xl rounded-full animate-pulse" />
                <div className="bg-primary/10 p-6 rounded-full border border-primary/20 relative">
                  <Bot className="h-16 w-16 text-primary" />
                </div>
              </div>
              <div className="space-y-3 max-w-sm">
                <h2 className="text-3xl font-headline font-bold">How can I help you?</h2>
                <p className="text-muted-foreground font-body leading-relaxed">
                  I can solve problems, brainstorm ideas, or just chat. Try using voice commands!
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
                <QuickPromptCard text="Solve a complex problem" onClick={() => setInput("Can you help me solve this problem: ")} />
                <QuickPromptCard text="Brainstorm viral ideas" onClick={() => setInput("Give me 5 viral video ideas for: ")} />
              </div>
            </div>
          ) : (
            <div className="space-y-8 pb-4">
              {messages.map((msg, i) => (
                <div key={i} className={cn(
                  "flex gap-4 animate-in fade-in slide-in-from-bottom-2 duration-300",
                  msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                )}>
                  <div className={cn(
                    "h-10 w-10 rounded-full flex items-center justify-center shrink-0 border shadow-sm",
                    msg.role === 'user' ? "bg-accent/20 border-accent/20" : "bg-primary/20 border-primary/20"
                  )}>
                    {msg.role === 'user' ? <User className="h-5 w-5 text-accent" /> : <Bot className="h-5 w-5 text-primary" />}
                  </div>
                  <div className={cn(
                    "group relative max-w-[80%] rounded-2xl p-4 font-body text-sm md:text-base leading-relaxed whitespace-pre-wrap shadow-lg",
                    msg.role === 'user' 
                      ? "bg-accent/10 text-foreground border border-accent/20 rounded-tr-none" 
                      : "bg-muted/50 text-foreground border border-border/50 rounded-tl-none"
                  )}>
                    {msg.content}
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <CopyButton text={msg.content} className="h-8 w-8 hover:bg-background/20" />
                      {msg.role === 'ai' && (
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="h-8 w-8 hover:bg-background/20"
                          onClick={() => speak(msg.content)}
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex gap-4 animate-pulse">
                  <div className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Bot className="h-5 w-5 text-primary" />
                  </div>
                  <div className="bg-muted/50 rounded-2xl p-5 rounded-tl-none border border-border/50 w-24 flex items-center justify-center shadow-lg">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </ScrollArea>

        <div className="p-6 border-t border-border/50 bg-background/50">
          <form onSubmit={handleGenerate} className="relative max-w-4xl mx-auto flex gap-3">
            <div className="relative flex-1">
              <Input 
                placeholder={isListening ? "I'm listening..." : "Type your message or use voice..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="h-14 pr-14 pl-6 rounded-full bg-card border-border/50 focus-visible:ring-primary/50 text-base shadow-lg"
                disabled={loading}
              />
              <Button 
                type="button"
                onClick={toggleListening}
                variant="ghost"
                size="icon"
                className={cn(
                  "absolute right-2 top-2 h-10 w-10 rounded-full",
                  isListening ? "text-red-500 bg-red-500/10 animate-pulse" : "text-muted-foreground hover:bg-accent/10"
                )}
              >
                {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
              </Button>
            </div>
            <Button 
              type="submit" 
              size="icon"
              disabled={loading || !input.trim()}
              className="h-14 w-14 rounded-full bg-primary hover:bg-primary/90 glow-purple shrink-0 transition-transform active:scale-95"
            >
              {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : <Send className="h-6 w-6" />}
            </Button>
          </form>
          <p className="text-[10px] text-center text-muted-foreground mt-3 font-body opacity-50 uppercase tracking-tighter">
            Powered by Gemini Pro • Secure Local Storage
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
      className="p-4 text-left text-sm font-body border border-border/50 rounded-2xl hover:bg-primary/5 hover:border-primary/30 transition-all group flex items-center justify-between bg-card/30"
    >
      <span className="text-muted-foreground group-hover:text-foreground transition-colors">{text}</span>
      <Zap className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
    </button>
  );
}
