"use client";

import { ArrowLeft, MoreVertical, Send, ImageIcon, Paperclip } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { useState } from 'react';

export default function ChatPage() {
  const [message, setMessage] = useState('');
  
  const conversation = {
    user: "Sarah Martinez",
    avatar: "S",
    rating: 4.8,
    verified: true,
    type: "Task",
    title: "Move furniture to new apartment",
    status: "Active",
  };

  const messages = [
    {
      id: 1,
      sender: "them",
      text: "Hi! I'm interested in helping with your furniture move.",
      time: "10:30 AM",
      date: "Today",
    },
    {
      id: 2,
      sender: "me",
      text: "Great! Do you have experience with heavy furniture?",
      time: "10:32 AM",
    },
    {
      id: 3,
      sender: "them",
      text: "Yes, I've helped with many moves before. I have moving equipment and can bring a friend to help.",
      time: "10:35 AM",
    },
    {
      id: 4,
      sender: "me",
      text: "Perfect! The move is this Saturday. Are you available between 9 AM and 2 PM?",
      time: "10:38 AM",
    },
    {
      id: 5,
      sender: "them",
      text: "Yes, Saturday works great for me. I'll be there at 9 AM sharp.",
      time: "10:40 AM",
    },
    {
      id: 6,
      sender: "me",
      text: "Excellent! I'll send you the addresses.",
      time: "10:42 AM",
    },
  ];

  return (
    <div className="h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <Button variant="ghost" size="icon" className="flex-shrink-0">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            
            <Avatar className="h-10 w-10 flex-shrink-0">
              <div className="w-full h-full bg-primary/10 flex items-center justify-center text-base font-semibold text-primary">
                {conversation.avatar}
              </div>
            </Avatar>
            
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold truncate">{conversation.user}</p>
                {conversation.verified && (
                  <Badge variant="secondary" className="text-xs">✓</Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">★ {conversation.rating}</p>
            </div>
          </div>
          
          <Button variant="ghost" size="icon" className="flex-shrink-0">
            <MoreVertical className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Task Info Bar */}
        <div className="border-t border-border bg-muted/30">
          <div className="container mx-auto px-4 py-2">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <Badge variant="outline" className="text-xs flex-shrink-0">
                  {conversation.type}
                </Badge>
                <p className="text-sm truncate">{conversation.title}</p>
              </div>
              <Badge className="text-xs bg-accent text-accent-foreground flex-shrink-0">
                {conversation.status}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Messages */}
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-4 py-6 space-y-4">
          {messages.map((msg, idx) => {
            const showDate = idx === 0 || messages[idx - 1].date !== msg.date;
            
            return (
              <div key={msg.id}>
                {showDate && msg.date && (
                  <div className="flex justify-center mb-4">
                    <Badge variant="secondary" className="text-xs">
                      {msg.date}
                    </Badge>
                  </div>
                )}
                
                <div className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] space-y-1 ${msg.sender === 'me' ? 'items-end' : 'items-start'}`}>
                    <Card 
                      className={`p-3 ${
                        msg.sender === 'me' 
                          ? 'bg-primary text-primary-foreground' 
                          : 'bg-card'
                      }`}
                    >
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </Card>
                    <span className="text-xs text-muted-foreground px-1">
                      {msg.time}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Input Area */}
      <div className="border-t border-border bg-background">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-end gap-2">
            <Button variant="ghost" size="icon" className="flex-shrink-0">
              <Paperclip className="h-5 w-5" />
            </Button>
            
            <div className="flex-1 relative">
              <Input 
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="pr-10"
              />
              <Button 
                variant="ghost" 
                size="icon" 
                className="absolute right-0 top-0"
              >
                <ImageIcon className="h-4 w-4" />
              </Button>
            </div>
            
            <Button 
              size="icon" 
              className="flex-shrink-0"
              disabled={!message.trim()}
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
