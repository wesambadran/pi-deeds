import { Filter, Download, TrendingUp } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BottomNav } from "@/components/bottom-nav";

export default function TransactionsPage() {
  const summary = {
    totalEarned: 1840,
    totalSpent: 650,
    platformFees: 124.5,
    pendingBalance: 320,
  };

  const transactions = [
    {
      id: 1,
      type: "earned",
      title: "Dog walking for 2 weeks",
      amount: 150,
      fee: 7.5,
      net: 142.5,
      status: "completed",
      date: "Jan 15, 2024",
      user: "Mike T.",
      category: "Task",
    },
    {
      id: 2,
      type: "spent",
      title: "Gaming Laptop - RTX 3060",
      amount: 850,
      fee: 42.5,
      total: 892.5,
      status: "completed",
      date: "Jan 12, 2024",
      user: "John D.",
      category: "Marketplace",
    },
    {
      id: 3,
      type: "earned",
      title: "Website design consultation",
      amount: 120,
      fee: 6,
      net: 114,
      status: "completed",
      date: "Jan 10, 2024",
      user: "Jennifer L.",
      category: "Task",
    },
    {
      id: 4,
      type: "earned",
      title: "Mountain Bike - Trek",
      amount: 320,
      fee: 16,
      net: 304,
      status: "pending",
      date: "Jan 8, 2024",
      user: "Lisa M.",
      category: "Marketplace",
    },
    {
      id: 5,
      type: "earned",
      title: "Home cleaning before party",
      amount: 100,
      fee: 5,
      net: 95,
      status: "completed",
      date: "Jan 5, 2024",
      user: "David R.",
      category: "Task",
    },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 py-6 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold">Transactions</h1>
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
              <Download className="h-5 w-5" />
            </Button>
          </div>
          
          {/* Balance Summary */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="p-4 bg-primary-foreground/10 border-0 text-primary-foreground">
              <div className="flex items-center gap-2 mb-1">
                <TrendingUp className="h-4 w-4" />
                <p className="text-xs font-medium">Total Earned</p>
              </div>
              <p className="text-2xl font-bold">${summary.totalEarned.toFixed(2)}</p>
            </Card>
            
            <Card className="p-4 bg-primary-foreground/10 border-0 text-primary-foreground">
              <p className="text-xs font-medium mb-1">Total Spent</p>
              <p className="text-2xl font-bold">${summary.totalSpent.toFixed(2)}</p>
            </Card>
          </div>
        </div>
      </header>

      {/* Fee Summary */}
      <section className="container mx-auto px-4 -mt-6">
        <Card className="p-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Platform Fees Paid</p>
              <p className="text-lg font-bold">${summary.platformFees.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Pending Balance</p>
              <p className="text-lg font-bold text-accent">${summary.pendingBalance.toFixed(2)}</p>
            </div>
          </div>
        </Card>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-2 overflow-x-auto">
          <Button variant="default" size="sm" className="rounded-full flex-shrink-0">
            All
          </Button>
          <Button variant="outline" size="sm" className="rounded-full flex-shrink-0">
            Earned
          </Button>
          <Button variant="outline" size="sm" className="rounded-full flex-shrink-0">
            Spent
          </Button>
          <Button variant="outline" size="sm" className="rounded-full flex-shrink-0">
            Pending
          </Button>
          <Button variant="outline" size="icon" className="rounded-full flex-shrink-0">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Transaction List */}
      <main className="container mx-auto px-4 pb-6">
        <div className="space-y-3">
          {transactions.map((tx) => (
            <Card key={tx.id} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge 
                      variant={tx.type === "earned" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {tx.type === "earned" ? "Earned" : "Spent"}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {tx.category}
                    </Badge>
                    <Badge 
                      variant={tx.status === "completed" ? "outline" : "secondary"}
                      className="text-xs"
                    >
                      {tx.status}
                    </Badge>
                  </div>
                  
                  <h3 className="font-semibold leading-snug">{tx.title}</h3>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{tx.user}</span>
                    <span>•</span>
                    <span>{tx.date}</span>
                  </div>
                </div>
                
                <div className="text-right space-y-1">
                  <p className={`text-xl font-bold ${
                    tx.type === "earned" ? "text-primary" : "text-foreground"
                  }`}>
                    {tx.type === "earned" ? "+" : "-"}${tx.amount}
                  </p>
                  {tx.type === "earned" && tx.status === "completed" && (
                    <p className="text-xs text-muted-foreground">
                      Net: ${tx.net?.toFixed(2)}
                    </p>
                  )}
                  {tx.type === "spent" && (
                    <p className="text-xs text-muted-foreground">
                      Total: ${tx.total?.toFixed(2)}
                    </p>
                  )}
                </div>
              </div>
              
              <div className="pt-3 border-t border-border">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Platform Fee (5%)</span>
                  <span className="font-medium">${tx.fee.toFixed(2)}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
