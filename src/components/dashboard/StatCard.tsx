import { Card, CardContent } from "@/components/ui/card";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    positive: boolean;
  };
  status?: "success" | "warning" | "error" | "info";
}

export function StatCard({ title, value, icon: Icon, trend, status = "info" }: StatCardProps) {
  const statusColors = {
    success: "text-success border-success/20 bg-success/5",
    warning: "text-warning border-warning/20 bg-warning/5",
    error: "text-destructive border-destructive/20 bg-destructive/5",
    info: "text-accent border-accent/20 bg-accent/5",
  };

  const statusGradients = {
    success: "bg-gradient-to-br from-success/10 to-success/5",
    warning: "bg-gradient-to-br from-warning/10 to-warning/5",
    error: "bg-gradient-to-br from-destructive/10 to-destructive/5",
    info: "bg-gradient-to-br from-accent/10 to-accent/5",
  };

  return (
    <Card className="bg-gradient-card hover:shadow-xl transition-all duration-300 border-border hover:scale-105 overflow-hidden relative">
      <div className={`absolute inset-0 ${statusGradients[status]} opacity-50`}></div>
      <CardContent className="p-6 relative z-10">
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">{title}</p>
            <p className="text-4xl font-bold text-foreground">{value}</p>
            {trend && (
              <p className={cn("text-xs flex items-center gap-1.5 font-medium", trend.positive ? "text-success" : "text-muted-foreground")}>
                {trend.positive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {trend.value}
              </p>
            )}
          </div>
          <div className={cn("p-4 rounded-xl border-2 shadow-md", statusColors[status])}>
            <Icon className="h-7 w-7" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
