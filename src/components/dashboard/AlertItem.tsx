import { AlertCircle, AlertTriangle, Info, Clock } from "lucide-react";

interface AlertItemProps {
  type: "error" | "warning" | "info";
  message: string;
  timestamp: string;
  zone?: string;
}

export function AlertItem({ type, message, timestamp, zone }: AlertItemProps) {
  const typeConfig = {
    error: {
      icon: AlertCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
      borderColor: "border-l-destructive",
    },
    warning: {
      icon: AlertTriangle,
      color: "text-warning",
      bgColor: "bg-warning/10",
      borderColor: "border-l-warning",
    },
    info: {
      icon: Info,
      color: "text-accent",
      bgColor: "bg-accent/10",
      borderColor: "border-l-accent",
    },
  };

  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <div className={`flex gap-3 p-4 rounded-lg border-l-4 ${config.borderColor} ${config.bgColor} hover:shadow-lg transition-all duration-200 hover:translate-x-1 bg-card`}>
      <div className={`${config.color} mt-0.5 p-2 rounded-full ${config.bgColor}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1 space-y-1.5">
        <p className="text-sm font-semibold text-foreground leading-relaxed">{message}</p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
          <Clock className="h-3.5 w-3.5" />
          <span>{timestamp}</span>
          {zone && (
            <>
              <span className="text-border">•</span>
              <span className="px-2 py-0.5 rounded-md bg-muted text-foreground font-semibold">{zone}</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
