
"use client";

import { useEffect, useState } from "react";
import { getHistory, HistoryItem } from "@/lib/history-service";
import { useAuth } from "@/hooks/use-auth";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { History, Zap, Type, Hash, Clock, Copy, Trash2, Loader2 } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function HistoryPage() {
  const { user } = useAuth();
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadHistory() {
      if (user) {
        const data = await getHistory(user.uid);
        setHistory(data);
        setLoading(false);
      }
    }
    loadHistory();
  }, [user]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const filteredHistory = (type: string | 'all') => {
    if (type === 'all') return history;
    return history.filter(item => item.type === type);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <History className="h-8 w-8 text-primary" />
          Generation History
        </h1>
        <p className="text-muted-foreground font-body">Revisit and copy your past viral creations.</p>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="bg-card border border-border/50 mb-6">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="idea">Ideas</TabsTrigger>
          <TabsTrigger value="caption">Captions</TabsTrigger>
          <TabsTrigger value="hashtag">Hashtags</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-0">
          <HistoryGrid items={history} />
        </TabsContent>
        <TabsContent value="idea" className="mt-0">
          <HistoryGrid items={filteredHistory('idea')} />
        </TabsContent>
        <TabsContent value="caption" className="mt-0">
          <HistoryGrid items={filteredHistory('caption')} />
        </TabsContent>
        <TabsContent value="hashtag" className="mt-0">
          <HistoryGrid items={filteredHistory('hashtag')} />
        </TabsContent>
      </Tabs>

      {history.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed border-border/30 rounded-3xl">
          <History className="h-12 w-12 text-muted-foreground/30 mx-auto mb-4" />
          <p className="text-muted-foreground font-body italic">No history found. Start creating to see entries here!</p>
        </div>
      )}
    </div>
  );
}

function HistoryGrid({ items }: { items: HistoryItem[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {items.map((item) => (
        <Card key={item.id} className="bg-card/50 border-border/50 hover:border-primary/20 transition-all">
          <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between">
            <div className="flex items-center gap-2">
              <TypeIcon type={item.type} />
              <span className="text-xs text-muted-foreground font-body uppercase tracking-wider font-semibold">
                {item.type}
              </span>
            </div>
            <div className="flex items-center text-xs text-muted-foreground">
              <Clock className="h-3 w-3 mr-1" />
              {item.createdAt?.toDate().toLocaleDateString()}
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-3">
            <div>
              <p className="text-xs text-muted-foreground font-body mb-1">Topic</p>
              <p className="text-sm font-medium font-headline">{item.topic}</p>
            </div>
            <div className="p-3 bg-background/50 rounded-xl relative group">
              <p className="text-sm font-body line-clamp-3 pr-8 whitespace-pre-wrap">
                {Array.isArray(item.content) ? item.content.join(", ") : item.content}
              </p>
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <CopyButton text={Array.isArray(item.content) ? item.content.join(" ") : item.content} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function TypeIcon({ type }: { type: string }) {
  switch (type) {
    case 'idea': return <Zap className="h-4 w-4 text-primary" />;
    case 'caption': return <Type className="h-4 w-4 text-accent" />;
    case 'hashtag': return <Hash className="h-4 w-4 text-primary" />;
    default: return <History className="h-4 w-4" />;
  }
}
