import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface SensorCardProps {
  title: string;
  icon: LucideIcon;
  value: string;
  unit: string;
  status: "normal" | "warning" | "alert";
  zone: string;
}

export function SensorCard({ title, icon: Icon, value, unit, status, zone }: SensorCardProps) {
  const statusConfig = {
    normal: { color: "bg-success/10 text-success border-success/20", label: "Normal" },
    warning: { color: "bg-warning/10 text-warning border-warning/20", label: "Warning" },
    alert: { color: "bg-destructive/10 text-destructive border-destructive/20", label: "Alert" },
  };

  const config = statusConfig[status];

  return (
    <Card className="bg-gradient-card border-border hover:shadow-lg transition-smooth">
      <CardHeader className="pb-3 flex flex-row items-center justify-between">
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        <Icon className="h-5 w-5 text-primary" />
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-foreground">{value}</span>
          <span className="text-sm text-muted-foreground">{unit}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <Badge variant="outline" className={cn("text-xs", config.color)}>
            {config.label}
          </Badge>
          <span className="text-xs text-muted-foreground">{zone}</span>
        </div>
      </CardContent>
    </Card>
  );
}
