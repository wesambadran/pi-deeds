"use client";

import { useState } from "react";
import { ArrowLeft, MapPin, Share2, Flag, Star, Package, Truck } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { DisputeResolutionPanel } from "@/components/dispute-resolution-panel";

export default function ItemDetailPage() {
  const [purchased, setPurchased] = useState(false);
  const item = {
    id: 1,
    name: "Gaming Laptop - RTX 3060",
    description: "High-performance gaming laptop in excellent condition. Features NVIDIA RTX 3060 graphics card, Intel i7 processor, 16GB RAM, and 512GB SSD. Perfect for gaming, video editing, and other demanding tasks. Screen is in pristine condition with no scratches. Battery holds charge well. Comes with original charger and box. Barely used, selling because I upgraded to a desktop setup.",
    price: 850,
    originalPrice: 1200,
    condition: "Like New",
    category: "Electronics",
    location: "Downtown",
    postedDate: "3 days ago",
    views: 156,
    featured: true,
    delivery: {
      pickup: true,
      shipping: true,
    },
    seller: {
      id: "demo-seller-id",
      name: "John Davis",
      rating: 4.9,
      itemsSold: 34,
      memberSince: "2022",
      verified: true,
      responseTime: "Usually responds within 2 hours",
    },
    images: ["laptop", "laptop-screen", "laptop-keyboard"],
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

      {/* Image Gallery */}
      <section className="container mx-auto">
        <div className="aspect-square bg-muted relative">
          <img
            src={`/placeholder.svg?height=600&width=600&query=${item.images[0]}`}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          {item.featured && (
            <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
              Featured
            </Badge>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {item.images.map((_, i) => (
              <div 
                key={i} 
                className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-primary' : 'bg-white/50'}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Price & Title */}
        <section className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-balance leading-tight">{item.name}</h1>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <Badge variant="secondary">{item.category}</Badge>
                <Badge variant="outline">{item.condition}</Badge>
              </div>
            </div>
          </div>
          
          <div className="flex items-baseline gap-3">
            <p className="text-3xl font-bold text-primary">${item.price}</p>
            <p className="text-lg text-muted-foreground line-through">${item.originalPrice}</p>
          </div>
        </section>

        {/* Item Info */}
        <Card className="p-4 space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">Location</p>
              <p className="text-sm text-muted-foreground">{item.location}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Package className="h-5 w-5 text-muted-foreground mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium">Delivery</p>
              <div className="flex flex-wrap gap-2 mt-1">
                {item.delivery.pickup && (
                  <Badge variant="outline" className="text-xs">Local Pickup</Badge>
                )}
                {item.delivery.shipping && (
                  <Badge variant="outline" className="text-xs">Shipping Available</Badge>
                )}
              </div>
            </div>
          </div>
          
          <div className="pt-2 border-t border-border text-xs text-muted-foreground">
            {item.views} views · Posted {item.postedDate}
          </div>
        </Card>

        {/* Description */}
        <Card className="p-4 space-y-3">
          <h3 className="font-semibold">Description</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {item.description}
          </p>
        </Card>

        {/* Seller Info */}
        <Card className="p-4 space-y-4">
          <h3 className="font-semibold">Seller Information</h3>
          
          <div className="flex items-start gap-3">
            <Avatar className="h-12 w-12">
              <div className="w-full h-full bg-primary/10 flex items-center justify-center text-lg font-semibold text-primary">
                {item.seller.name.charAt(0)}
              </div>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="font-semibold">{item.seller.name}</p>
                {item.seller.verified && (
                  <Badge variant="secondary" className="text-xs">Verified</Badge>
                )}
              </div>
              <div className="space-y-1 mt-1">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-current text-accent" />
                    {item.seller.rating}
                  </span>
                  <span>{item.seller.itemsSold} sold</span>
                  <span>Since {item.seller.memberSince}</span>
                </div>
                <p className="text-xs text-muted-foreground">{item.seller.responseTime}</p>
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
            <span className="font-semibold text-foreground">Secure transaction:</span> A 5% platform fee (${(item.price * 0.05).toFixed(2)}) will be applied to protect both buyer and seller.
          </p>
        </Card>

        {/* Automated escrow / dispute lifecycle — shown once the item is purchased */}
        {purchased && (
          <DisputeResolutionPanel itemId={String(item.id)} counterpartyId={item.seller.id} isBuyer={true} />
        )}
      </main>

      {/* Bottom Actions */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border p-4">
        <div className="container mx-auto flex gap-3">
          <Button variant="outline" className="flex-1">
            Message Seller
          </Button>
          <Button className="flex-1" disabled={purchased} onClick={() => setPurchased(true)}>
            {purchased ? "Purchased" : "Buy Now"}
          </Button>
        </div>
      </div>
    </div>
  );
}
