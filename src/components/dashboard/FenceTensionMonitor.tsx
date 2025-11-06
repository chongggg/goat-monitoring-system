import { Card } from "@/components/ui/card";
import { Shield, AlertTriangle, Activity, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface FenceSensor {
  id: string;
  zone: string;
  tension: number;
  status: "normal" | "warning" | "critical";
  lastCheck: string;
}

const fenceSensors: FenceSensor[] = [
  { id: "1", zone: "North", tension: 85, status: "normal", lastCheck: "2 min ago" },
  { id: "2", zone: "East", tension: 62, status: "warning", lastCheck: "1 min ago" },
  { id: "3", zone: "South", tension: 92, status: "normal", lastCheck: "3 min ago" },
  { id: "4", zone: "West", tension: 78, status: "normal", lastCheck: "1 min ago" },
];

export function FenceTensionMonitor() {
  const getTensionColor = (status: string) => {
    switch (status) {
      case "critical":
        return "text-destructive bg-destructive/10 border-destructive/20";
      case "warning":
        return "text-warning bg-warning/10 border-warning/20";
      default:
        return "text-success bg-success/10 border-success/20";
    }
  };

  const getTensionIcon = (status: string) => {
    if (status === "critical") return AlertTriangle;
    if (status === "warning") return TrendingUp;
    return Shield;
  };

  const getTensionBarColor = (status: string) => {
    switch (status) {
      case "critical":
        return "bg-destructive";
      case "warning":
        return "bg-warning";
      default:
        return "bg-success";
    }
  };

  return (
    <Card className="p-6 bg-gradient-card border-border hover:shadow-2xl transition-all duration-500">
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-1 bg-gradient-metal rounded-full"></div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-foreground">Fence Tension Monitor</h3>
            <p className="text-sm text-muted-foreground">Live perimeter security readings</p>
          </div>
          <div className="p-3 bg-success/10 rounded-xl border-2 border-success/20 animate-pulse-glow">
            <Activity className="h-6 w-6 text-success" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fenceSensors.map((sensor, index) => {
            const TensionIcon = getTensionIcon(sensor.status);
            return (
              <div
                key={sensor.id}
                className={cn(
                  "group p-5 rounded-xl border-2 transition-all duration-300",
                  "hover:scale-[1.02] hover:shadow-xl cursor-pointer",
                  "bg-gradient-to-br from-card to-card/50",
                  sensor.status === "warning" && "animate-pulse-glow",
                  sensor.status === "critical" && "animate-blink-alert",
                  "animate-fade-in"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2.5 rounded-lg border-2 transition-all duration-300",
                      "group-hover:scale-110",
                      getTensionColor(sensor.status)
                    )}>
                      <TensionIcon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground">{sensor.zone} Fence</h4>
                      <p className="text-xs text-muted-foreground">{sensor.lastCheck}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "text-3xl font-bold transition-colors",
                      sensor.status === "critical" ? "text-destructive" :
                      sensor.status === "warning" ? "text-warning" : "text-success"
                    )}>
                      {sensor.tension}
                    </p>
                    <p className="text-xs text-muted-foreground">PSI</p>
                  </div>
                </div>

                {/* Tension bar */}
                <div className="relative">
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-1000 relative",
                        getTensionBarColor(sensor.status)
                      )}
                      style={{ width: `${sensor.tension}%` }}
                    >
                      <div className="absolute inset-0 animate-shimmer"></div>
                    </div>
                  </div>
                  <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                    <span>0</span>
                    <span>50</span>
                    <span>100 PSI</span>
                  </div>
                </div>

                {/* Status badge */}
                <div className="mt-3 flex items-center justify-between">
                  <span className={cn(
                    "text-xs font-semibold uppercase px-3 py-1 rounded-full border",
                    getTensionColor(sensor.status)
                  )}>
                    {sensor.status}
                  </span>
                  {sensor.status !== "normal" && (
                    <button className="text-xs text-primary hover:text-primary/80 font-semibold transition-colors">
                      View Details →
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Overall status */}
        <div className="p-4 bg-gradient-to-r from-success/5 to-primary/5 rounded-xl border-2 border-success/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success rounded-lg animate-pulse-glow">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-foreground">Perimeter Status: Secure</p>
                <p className="text-sm text-muted-foreground">1 zone requires attention</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-success">75%</p>
              <p className="text-xs text-muted-foreground">Avg Tension</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
