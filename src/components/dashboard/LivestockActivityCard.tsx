import { Card } from "@/components/ui/card";
import { Activity, Heart, TrendingUp, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnimalStatus {
  id: string;
  name: string;
  activity: "active" | "resting" | "feeding" | "alert";
  health: number;
  location: string;
}

const animalStatuses: AnimalStatus[] = [
  { id: "1", name: "Goat #A-001", activity: "feeding", health: 98, location: "North Pasture" },
  { id: "2", name: "Goat #A-007", activity: "active", health: 95, location: "East Pasture" },
  { id: "3", name: "Goat #A-012", activity: "resting", health: 92, location: "South Pasture" },
  { id: "4", name: "Goat #A-023", activity: "alert", health: 88, location: "West Pasture" },
  { id: "5", name: "Goat #A-034", activity: "active", health: 96, location: "North Pasture" },
  { id: "6", name: "Goat #A-041", activity: "feeding", health: 94, location: "Central" },
];

export function LivestockActivityCard() {
  const getActivityColor = (activity: string) => {
    switch (activity) {
      case "active":
        return "text-success bg-success/10 border-success/20";
      case "feeding":
        return "text-accent bg-accent/10 border-accent/20";
      case "resting":
        return "text-muted-foreground bg-muted/50 border-muted";
      case "alert":
        return "text-destructive bg-destructive/10 border-destructive/20 animate-pulse";
      default:
        return "text-primary bg-primary/10 border-primary/20";
    }
  };

  const getActivityIcon = (activity: string) => {
    switch (activity) {
      case "active":
        return Activity;
      case "feeding":
        return Zap;
      case "alert":
        return TrendingUp;
      default:
        return Heart;
    }
  };

  const getHealthColor = (health: number) => {
    if (health >= 95) return "text-success";
    if (health >= 85) return "text-warning";
    return "text-destructive";
  };

  return (
    <Card className="p-6 bg-gradient-card border-border hover:shadow-2xl transition-all duration-500 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-32 -mt-32 animate-pulse"></div>
      
      <div className="space-y-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="h-10 w-1 bg-gradient-primary rounded-full"></div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-foreground">Live Activity Monitor</h3>
            <p className="text-sm text-muted-foreground">Real-time livestock status updates</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-success/10 border border-success/20 rounded-full">
            <div className="h-2 w-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-xs font-semibold text-success">LIVE</span>
          </div>
        </div>

        <div className="space-y-2">
          {animalStatuses.map((animal, index) => {
            const ActivityIcon = getActivityIcon(animal.activity);
            return (
              <div
                key={animal.id}
                className={cn(
                  "group p-4 rounded-xl border-2 transition-all duration-300",
                  "hover:scale-[1.02] hover:shadow-lg cursor-pointer",
                  "bg-card/50 backdrop-blur-sm",
                  "animate-fade-in"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "relative p-3 rounded-xl border-2 transition-all duration-300",
                    "group-hover:scale-110",
                    getActivityColor(animal.activity)
                  )}>
                    <ActivityIcon className="h-5 w-5" />
                    {animal.activity === "alert" && (
                      <div className="absolute inset-0 rounded-xl bg-destructive/20 animate-ping"></div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                      {animal.name}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={cn(
                        "text-xs font-semibold uppercase px-2 py-0.5 rounded-full border",
                        getActivityColor(animal.activity)
                      )}>
                        {animal.activity}
                      </span>
                      <span className="text-xs text-muted-foreground">• {animal.location}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end">
                      <Heart className={cn("h-4 w-4", getHealthColor(animal.health))} />
                      <span className={cn("text-lg font-bold", getHealthColor(animal.health))}>
                        {animal.health}%
                      </span>
                    </div>
                    <div className="mt-1 w-20 h-1.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          animal.health >= 95 ? "bg-success" :
                          animal.health >= 85 ? "bg-warning" : "bg-destructive"
                        )}
                        style={{ width: `${animal.health}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
