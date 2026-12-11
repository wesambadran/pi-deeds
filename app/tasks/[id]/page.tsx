"use client";

import { useState } from "react";
import { ArrowLeft, MapPin, Clock, DollarSign, Share2, Flag, Star } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { DisputeResolutionPanel } from "@/components/dispute-resolution-panel";

export default function TaskDetailPage() {
  const [applied, setApplied] = useState(false);
  const task = {
    id: 1,
    title: "Move furniture to new apartment",
    description: "I need help moving some furniture from my current apartment to a new place about 5 miles away. Items include: a medium-sized couch, dining table with 4 chairs, and approximately 15 boxes. The move needs to happen this Saturday between 9 AM and 2 PM. I have a truck, just need help with lifting and carrying. Both locations have elevators. Looking for 2 people who can commit to the full time window.",
    category: "Moving",
    price: 80,
    location: "Downtown to North Park",
    timeframe: "This Saturday, 9 AM - 2 PM",
    urgent: true,
    postedDate: "2 days ago",
    applicants: 12,
    poster: {
      id: "demo-poster-id",
      name: "Sarah Martinez",
      rating: 4.8,
      completedTasks: 23,
      memberSince: "2023",
      verified: true,
    },
  };

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-lg font-semibold">Task Details</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon">
              <Share2 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Flag className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Title & Category */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary">{task.category}</Badge>
            {task.urgent && (
              <Badge className="bg-accent text-accent-foreground">Urgent</Badge>
            )}
            <span className="text-sm text-muted-foreground">{task.postedDate}</span>
          </div>
          <h1 className="text-2xl font-bold text-balance leading-tight">{task.title}</h1>
        </section>

        {/* Price & Details */}
        <Card className="p-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">Budget</p>
              <p className="text-3xl font-bold text-primary">${task.price}</p>
            </div>
            <div className="text-right space-y-1">
              <p className="text-sm text-muted-foreground">{task.applicants} applicants</p>
              <Badge variant="outline" className="text-xs">Active</Badge>
            </div>
          </div>
        </Card>

        {/* Task Info */}
        <Card className="p-4 space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">Location</p>
              <p className="text-sm text-muted-foreground">{task.location}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">Timeframe</p>
              <p className="text-sm text-muted-foreground">{task.timeframe}</p>
            </div>
          </div>
        </Card>

        {/* Description */}
        <Card className="p-4 space-y-3">
          <h3 className="font-semibold">Description</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {task.description}
          </p>
        </Card>

        {/* Poster Info */}
        <Card className="p-4 space-y-4">
          <h3 className="font-semibold">Posted by</h3>
          
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <div className="w-full h-full bg-primary/10 flex items-center justify-center text-lg font-semibold text-primary">
                {task.poster.name.charAt(0)}
              </div>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold">{task.poster.name}</p>
                {task.poster.verified && (
                  <Badge variant="secondary" className="text-xs">Verified</Badge>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-current text-accent" />
                  {task.poster.rating}
                </span>
                <span>{task.poster.completedTasks} tasks</span>
                <span>Since {task.poster.memberSince}</span>
              </div>
            </div>
            
            <Button variant="outline" size="sm">
              View Profile
            </Button>
          </div>
        </Card>

        {/* Commission Notice */}
        <Card className="p-4 bg-muted/50">
          <p className="text-sm text-muted-foreground leading-relaxed">
            <span className="font-semibold text-foreground">Platform fee:</span> A 5% commission (${(task.price * 0.05).toFixed(2)}) will be applied to this transaction to maintain and improve the platform.
          </p>
        </Card>

        {/* Automated escrow / dispute lifecycle — shown once the task is accepted */}
        {applied && (
          <DisputeResolutionPanel itemId={String(task.id)} counterpartyId={task.poster.id} isBuyer={true} />
        )}
      </main>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border p-4">
        <div className="container mx-auto flex gap-3">
          <Button variant="outline" className="flex-1">
            Message Poster
          </Button>
          <Button className="flex-1" disabled={applied} onClick={() => setApplied(true)}>
            {applied ? "Applied" : "Apply for Task"}
          </Button>
        </div>
      </div>
    </div>
  );
}
