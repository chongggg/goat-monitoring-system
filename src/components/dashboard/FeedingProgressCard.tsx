import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wheat, Clock, TrendingDown, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeedingStatus {
  totalCapacity: number;
  currentLevel: number;
  lastFeed: string;
  nextScheduled: string;
  consumptionRate: number;
  autoFeedEnabled: boolean;
}

const feedingStatus: FeedingStatus = {
  totalCapacity: 500,
  currentLevel: 285,
  lastFeed: "2 hours ago",
  nextScheduled: "in 4 hours",
  consumptionRate: 12.5,
  autoFeedEnabled: true,
};

export function FeedingProgressCard() {
  const percentage = (feedingStatus.currentLevel / feedingStatus.totalCapacity) * 100;
  const isLow = percentage < 30;
  const isMedium = percentage >= 30 && percentage < 60;

  return (
    <Card className="p-6 bg-gradient-card border-border hover:shadow-2xl transition-all duration-500 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -mr-32 -mb-32"></div>
      
      <div className="space-y-6 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-1 bg-gradient-earth rounded-full"></div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">Feed Management</h3>
              <p className="text-sm text-muted-foreground">Central feed storage & distribution</p>
            </div>
          </div>
          {feedingStatus.autoFeedEnabled && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/20 rounded-full">
              <Zap className="h-4 w-4 text-primary animate-pulse" />
              <span className="text-xs font-semibold text-primary">AUTO MODE</span>
            </div>
          )}
        </div>

        {/* Main feed level display */}
        <div className="relative">
          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Current Feed Level</p>
              <div className="flex items-baseline gap-2">
                <p className="text-5xl font-bold text-foreground">{feedingStatus.currentLevel}</p>
                <p className="text-2xl text-muted-foreground">/ {feedingStatus.totalCapacity} kg</p>
              </div>
            </div>
            <div className={cn(
              "px-4 py-2 rounded-xl font-bold text-2xl",
              isLow ? "bg-destructive/10 text-destructive border-2 border-destructive/20 animate-pulse" :
              isMedium ? "bg-warning/10 text-warning border-2 border-warning/20" :
              "bg-success/10 text-success border-2 border-success/20"
            )}>
              {Math.round(percentage)}%
            </div>
          </div>

          {/* Animated progress bar */}
          <div className="relative h-12 bg-muted rounded-2xl overflow-hidden border-2 border-border shadow-inner">
            <div
              className={cn(
                "h-full rounded-2xl transition-all duration-1000 relative",
                isLow ? "bg-gradient-to-r from-destructive to-destructive/70" :
                isMedium ? "bg-gradient-to-r from-warning to-warning/70" :
                "bg-gradient-to-r from-success to-success/70"
              )}
              style={{ width: `${percentage}%` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              {/* Liquid wave effect */}
              <div className="absolute top-0 left-0 right-0 h-full opacity-30">
                <svg className="w-full h-full" preserveAspectRatio="none">
                  <path
                    d="M0,6 Q5,0 10,6 T20,6 T30,6 T40,6 T50,6 T60,6 T70,6 T80,6 T90,6 T100,6 V20 H0 Z"
                    fill="white"
                    className="animate-pulse"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Level markers */}
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>Empty</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>Full</span>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="interactive-card p-4 bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-primary/20">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Last Feed</span>
            </div>
            <p className="text-lg font-bold text-foreground">{feedingStatus.lastFeed}</p>
          </div>

          <div className="interactive-card p-4 bg-gradient-to-br from-accent/5 to-accent/10 rounded-xl border border-accent/20">
            <div className="flex items-center gap-2 mb-2">
              <Wheat className="h-4 w-4 text-accent" />
              <span className="text-xs text-muted-foreground">Next Feed</span>
            </div>
            <p className="text-lg font-bold text-foreground">{feedingStatus.nextScheduled}</p>
          </div>

          <div className="interactive-card p-4 bg-gradient-to-br from-warning/5 to-warning/10 rounded-xl border border-warning/20">
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="h-4 w-4 text-warning" />
              <span className="text-xs text-muted-foreground">Rate</span>
            </div>
            <p className="text-lg font-bold text-foreground">{feedingStatus.consumptionRate} kg/h</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <Button 
            className="flex-1 bg-gradient-primary text-white font-bold py-6 rounded-xl hover:shadow-xl hover:scale-[1.02] transition-all duration-300"
          >
            <Zap className="mr-2 h-5 w-5" />
            Feed Now
          </Button>
          <Button 
            variant="outline"
            className="px-6 border-2 font-bold hover:bg-muted hover:scale-105 transition-all duration-300"
          >
            Schedule
          </Button>
        </div>

        {/* Warning banner */}
        {isLow && (
          <div className="p-4 bg-destructive/10 border-2 border-destructive/20 rounded-xl animate-pulse-glow">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-destructive rounded-lg">
                <Wheat className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-destructive">Low Feed Alert</p>
                <p className="text-sm text-muted-foreground">Feed level below 30%. Refill recommended.</p>
              </div>
              <Button size="sm" className="bg-destructive hover:bg-destructive/90 text-white font-bold">
                Order Feed
              </Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
