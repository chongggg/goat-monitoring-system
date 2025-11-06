import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Camera } from "lucide-react";

interface CameraFeedProps {
  zone: string;
  imageUrl: string;
  status: "active" | "inactive" | "error";
}

export function CameraFeed({ zone, imageUrl, status }: CameraFeedProps) {
  const statusColors = {
    active: "bg-success text-success-foreground",
    inactive: "bg-muted text-muted-foreground",
    error: "bg-destructive text-destructive-foreground",
  };

  return (
    <Card className="overflow-hidden bg-card border-2 border-border hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] group">
      <div className="relative aspect-video bg-muted">
        <img 
          src={imageUrl} 
          alt={`Camera feed ${zone}`} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
        <Badge className={`absolute top-3 right-3 ${statusColors[status]} shadow-lg px-3 py-1`}>
          <div className="h-2 w-2 rounded-full bg-current mr-2 animate-pulse" />
          <span className="font-semibold">{status}</span>
        </Badge>
      </div>
      <CardHeader className="p-4 bg-gradient-to-br from-card to-muted/20">
        <CardTitle className="text-base flex items-center gap-2 font-bold">
          <div className="p-1.5 rounded-md bg-primary/10">
            <Camera className="h-4 w-4 text-primary" />
          </div>
          {zone}
        </CardTitle>
      </CardHeader>
    </Card>
  );
}
