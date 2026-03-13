
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Settings, User, Bell, Shield, Moon, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-headline font-bold flex items-center gap-2">
          <Settings className="h-8 w-8 text-primary" />
          Settings
        </h1>
        <p className="text-muted-foreground font-body">Manage your assistant preferences and account.</p>
      </div>

      <div className="grid gap-6">
        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Moon className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Appearance</CardTitle>
            </div>
            <CardDescription>Customize how the assistant looks for you.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="dark-mode" className="font-body">Dark Mode</Label>
              <Switch id="dark-mode" defaultChecked />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Volume2 className="h-5 w-5 text-accent" />
              <CardTitle className="text-lg">Voice & Audio</CardTitle>
            </div>
            <CardDescription>Settings for text-to-speech and microphone.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="voice-output" className="font-body">Enable Voice Output</Label>
              <Switch id="voice-output" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="auto-listen" className="font-body">Auto-listen after AI response</Label>
              <Switch id="auto-listen" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-500" />
              <CardTitle className="text-lg">Privacy & Security</CardTitle>
            </div>
            <CardDescription>Control your data and how it's stored.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="cloud-sync" className="font-body">Sync Chat to Cloud (Firebase)</Label>
              <Switch id="cloud-sync" defaultChecked />
            </div>
            <Button variant="destructive" className="w-full sm:w-auto">Clear Local Chat History</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
