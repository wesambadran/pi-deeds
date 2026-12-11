import { Search, MoreVertical } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Avatar } from "@/components/ui/avatar";
import { BottomNav } from "@/components/bottom-nav";

export default function MessagesPage() {
  const conversations = [
    {
      id: 1,
      user: "Sarah Martinez",
      avatar: "S",
      lastMessage: "Thanks! I'll be there at 9 AM sharp.",
      time: "2 min ago",
      unread: true,
      type: "Task",
      title: "Move furniture to new apartment",
    },
    {
      id: 2,
      user: "Mike Thompson",
      avatar: "M",
      lastMessage: "Is the dog friendly with other pets?",
      time: "1 hour ago",
      unread: true,
      type: "Task",
      title: "Dog walking for 2 weeks",
    },
    {
      id: 3,
      user: "John Davis",
      avatar: "J",
      lastMessage: "Yes, the laptop is still available!",
      time: "3 hours ago",
      unread: false,
      type: "Marketplace",
      title: "Gaming Laptop - RTX 3060",
    },
    {
      id: 4,
      user: "Emma Wilson",
      avatar: "E",
      lastMessage: "Payment received, will ship tomorrow.",
      time: "Yesterday",
      unread: false,
      type: "Marketplace",
      title: "Leather Sofa - 3 Seater",
    },
    {
      id: 5,
      user: "Alex Roberts",
      avatar: "A",
      lastMessage: "The website looks great, thank you!",
      time: "2 days ago",
      unread: false,
      type: "Task",
      title: "Website design consultation",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
        <div className="container mx-auto px-4 py-4 space-y-3">
          <h1 className="text-xl font-bold">Messages</h1>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search conversations..." 
              className="pl-10"
            />
          </div>
        </div>
      </header>

      {/* Conversations List */}
      <main className="container mx-auto px-4 py-4">
        <div className="space-y-2">
          {conversations.map((conv) => (
            <Card 
              key={conv.id} 
              className={`p-4 hover:bg-muted/50 transition-colors cursor-pointer ${
                conv.unread ? 'bg-muted/30' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center text-base font-semibold text-primary">
                      {conv.avatar}
                    </div>
                  </Avatar>
                  {conv.unread && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-background" />
                  )}
                </div>
                
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`font-semibold truncate ${conv.unread ? 'text-foreground' : 'text-foreground'}`}>
                      {conv.user}
                    </p>
                    <span className="text-xs text-muted-foreground flex-shrink-0">
                      {conv.time}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {conv.type}
                    </Badge>
                    <p className="text-xs text-muted-foreground truncate">
                      {conv.title}
                    </p>
                  </div>
                  
                  <p className={`text-sm truncate ${
                    conv.unread ? 'font-medium text-foreground' : 'text-muted-foreground'
                  }`}>
                    {conv.lastMessage}
                  </p>
                </div>
                
                <Button variant="ghost" size="icon" className="flex-shrink-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
