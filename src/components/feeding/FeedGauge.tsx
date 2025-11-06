import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Droplets } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeedGaugeProps {
  zone: string;
  level: number; // 0-100
  capacity: string;
  lastFed: string;
  onFeedNow?: () => void;
}

export function FeedGauge({ zone, level, capacity, lastFed, onFeedNow }: FeedGaugeProps) {
  const getStatusColor = (level: number) => {
    if (level > 60) return "text-success";
    if (level > 30) return "text-warning";
    return "text-destructive";
  };

  const getProgressColor = (level: number) => {
    if (level > 60) return "bg-success";
    if (level > 30) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <Card className="bg-gradient-card border-border hover:shadow-lg transition-smooth">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center justify-between">
          <span>{zone} Zone</span>
          <Droplets className={cn("h-5 w-5", getStatusColor(level))} />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Feed Level</span>
            <span className={cn("font-bold", getStatusColor(level))}>{level}%</span>
          </div>
          <Progress value={level} className="h-3" />
        </div>

        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Capacity:</span>
            <span className="font-medium text-foreground">{capacity}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Last Fed:</span>
            <span className="font-medium text-foreground">{lastFed}</span>
          </div>
        </div>

        <Button onClick={onFeedNow} className="w-full" variant="outline" size="sm">
          Feed Now
        </Button>
      </CardContent>
    </Card>
  );
}
