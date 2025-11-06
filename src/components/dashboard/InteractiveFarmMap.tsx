import { Card } from "@/components/ui/card";
import { MapPin, Camera, AlertTriangle, CheckCircle, Droplets, Wind, Thermometer, Trees } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface MapMarker {
  id: string;
  x: number;
  y: number;
  type: "goat" | "camera" | "fence" | "feeder" | "water" | "shelter";
  status: "normal" | "alert" | "active" | "warning";
  label: string;
  count?: number;
  details?: string;
}

interface FarmZone {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

const zones: FarmZone[] = [
  { id: "north", name: "North Section", x: 10, y: 5, width: 80, height: 25, color: "from-farm-grass/20 to-farm-grass/10" },
  { id: "east", name: "East Section", x: 65, y: 30, width: 30, height: 35, color: "from-farm-green/20 to-farm-green/10" },
  { id: "south", name: "South Section", x: 15, y: 65, width: 70, height: 30, color: "from-farm-brown/20 to-farm-brown/10" },
  { id: "west", name: "West Section", x: 5, y: 35, width: 25, height: 30, color: "from-primary/20 to-primary/10" },
  { id: "center", name: " Central Section", x: 40, y: 40, width: 20, height: 20, color: "from-accent/20 to-accent/10" },
];

const markers: MapMarker[] = [
  { id: "1", x: 25, y: 18, type: "goat", status: "normal", label: "North Herd", count: 5, details: "Grazing peacefully" },
  { id: "2", x: 75, y: 40, type: "goat", status: "active", label: "East Herd", count: 3, details: "Active movement" },
  { id: "3", x: 50, y: 75, type: "goat", status: "alert", label: "South Herd", count: 7, details: "Alert detected!" },
  { id: "4", x: 15, y: 50, type: "goat", status: "normal", label: "West Herd", count: 2, details: "Resting" },
  { id: "5", x: 50, y: 10, type: "camera", status: "active", label: "North Camera", details: "Live feed active" },
  { id: "6", x: 88, y: 48, type: "camera", status: "active", label: "East Camera", details: "Recording" },
  { id: "7", x: 50, y: 90, type: "camera", status: "active", label: "South Camera", details: "Night vision ON" },
  { id: "8", x: 12, y: 48, type: "camera", status: "active", label: "West Camera", details: "360° view" },
  { id: "9", x: 78, y: 68, type: "fence", status: "alert", label: "SE Fence", details: "Low tension detected" },
  { id: "10", x: 25, y: 28, type: "fence", status: "warning", label: "NW Fence", details: "Check required" },
  { id: "11", x: 50, y: 48, type: "feeder", status: "active", label: "Central Feeder", details: "72% capacity" },
  { id: "12", x: 70, y: 55, type: "feeder", status: "normal", label: "East Feeder", details: "85% full" },
  { id: "13", x: 42, y: 55, type: "water", status: "active", label: "Water Station", details: "Clean, fresh water" },
  { id: "14", x: 58, y: 42, type: "shelter", status: "normal", label: "Shelter Zone", details: "4 goats resting" },
];

export function InteractiveFarmMap() {
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(null);
  const [hoveredMarker, setHoveredMarker] = useState<string | null>(null);

  const getMarkerColor = (marker: MapMarker) => {
    if (marker.status === "alert") return "bg-destructive border-destructive shadow-[0_0_20px_rgba(239,68,68,0.5)] animate-blink-alert";
    if (marker.status === "warning") return "bg-warning border-warning shadow-[0_0_15px_rgba(251,191,36,0.4)] animate-pulse";
    if (marker.status === "active") return "bg-success border-success shadow-[0_0_20px_rgba(34,197,94,0.4)] animate-pulse-glow";
    return "bg-primary border-primary shadow-[0_0_15px_rgba(139,92,246,0.3)]";
  };

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case "camera":
        return Camera;
      case "fence":
        return AlertTriangle;
      case "feeder":
        return CheckCircle;
      case "water":
        return Droplets;
      case "shelter":
        return Trees;
      default:
        return MapPin;
    }
  };

  return (
    <Card className="p-6 bg-gradient-card border-border hover:shadow-2xl transition-all duration-500 overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -mr-48 -mt-48 animate-pulse"></div>
      
      <div className="space-y-4 relative z-10">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-1 bg-gradient-primary rounded-full"></div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">Interactive Farm Map</h3>
              <p className="text-sm text-muted-foreground">Click markers for details • Hover over zones</p>
            </div>
          </div>
          <div className="flex gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-success/10 border border-success/20 rounded-full">
              <div className="h-2 w-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-success">Active</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-warning/10 border border-warning/20 rounded-full">
              <div className="h-2 w-2 bg-warning rounded-full animate-pulse"></div>
              <span className="text-xs font-semibold text-warning">Warning</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-destructive/10 border border-destructive/20 rounded-full">
              <div className="h-2 w-2 bg-destructive rounded-full animate-blink-alert"></div>
              <span className="text-xs font-semibold text-destructive">Alert</span>
            </div>
          </div>
        </div>

        <div className="relative bg-gradient-to-br from-farm-green/10 via-farm-grass/5 to-farm-brown/10 rounded-2xl border-2 border-border p-6 min-h-[500px] overflow-hidden backdrop-blur-sm">
          {/* Grid background */}
          <div className="absolute inset-0 opacity-5">
            <div className="grid grid-cols-20 grid-rows-20 h-full w-full">
              {Array.from({ length: 400 }).map((_, i) => (
                <div key={i} className="border border-muted"></div>
              ))}
            </div>
          </div>

          {/* Farm zones */}
          {zones.map((zone) => (
            <div
              key={zone.id}
              className={cn(
                "absolute rounded-xl border-2 border-dashed border-muted transition-all duration-300",
                "hover:border-primary hover:scale-[1.02] cursor-pointer group",
                `bg-gradient-to-br ${zone.color}`
              )}
              style={{
                left: `${zone.x}%`,
                top: `${zone.y}%`,
                width: `${zone.width}%`,
                height: `${zone.height}%`,
              }}
            >
              <div className="absolute top-2 left-2 px-2 py-1 bg-background/80 backdrop-blur-sm rounded-lg border border-border opacity-60 group-hover:opacity-100 transition-opacity">
                <span className="text-xs font-semibold text-foreground">{zone.name}</span>
              </div>
            </div>
          ))}

          {/* Map markers */}
          {markers.map((marker) => {
            const Icon = getMarkerIcon(marker.type);
            const isHovered = hoveredMarker === marker.id;
            const isSelected = selectedMarker?.id === marker.id;

            return (
              <div
                key={marker.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                onMouseEnter={() => setHoveredMarker(marker.id)}
                onMouseLeave={() => setHoveredMarker(null)}
                onClick={() => setSelectedMarker(marker)}
              >
                <div
                  className={cn(
                    "relative p-3 rounded-full border-3 cursor-pointer transition-all duration-300",
                    "hover:scale-125 hover:shadow-2xl backdrop-blur-sm",
                    getMarkerColor(marker),
                    isSelected && "scale-125 ring-4 ring-primary/40"
                  )}
                >
                  <Icon className="h-5 w-5 text-white drop-shadow-lg" />
                  {marker.count && (
                    <div className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center border-2 border-white shadow-lg animate-pulse">
                      {marker.count}
                    </div>
                  )}
                </div>

                {/* Hover tooltip */}
                {isHovered && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-3 px-4 py-3 bg-popover/95 backdrop-blur-md border-2 border-primary rounded-xl shadow-2xl whitespace-nowrap z-20 animate-scale-in min-w-[180px]">
                    <p className="text-sm font-bold text-foreground mb-1">{marker.label}</p>
                    {marker.count && (
                      <p className="text-xs text-muted-foreground mb-1">🐐 Count: <span className="font-semibold text-primary">{marker.count}</span></p>
                    )}
                    {marker.details && (
                      <p className="text-xs text-muted-foreground italic">{marker.details}</p>
                    )}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-3 h-3 bg-popover border-r-2 border-b-2 border-primary"></div>
                  </div>
                )}

                {/* Pulse effect for alerts */}
                {marker.status === "alert" && (
                  <div className="absolute inset-0 rounded-full bg-destructive/30 animate-ping"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected marker details */}
        {selectedMarker && (
          <div className="p-5 bg-gradient-to-br from-primary/10 to-accent/5 border-2 border-primary/30 rounded-2xl animate-fade-in shadow-xl backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className={cn("p-3 rounded-xl shadow-lg", getMarkerColor(selectedMarker))}>
                {(() => {
                  const Icon = getMarkerIcon(selectedMarker.type);
                  return <Icon className="h-6 w-6 text-white" />;
                })()}
              </div>
              <div className="flex-1 space-y-2">
                <div>
                  <h4 className="text-lg font-bold text-foreground">{selectedMarker.label}</h4>
                  <p className="text-sm text-muted-foreground capitalize flex items-center gap-2">
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-xs font-semibold border",
                      selectedMarker.status === "alert" && "bg-destructive/10 text-destructive border-destructive/20",
                      selectedMarker.status === "warning" && "bg-warning/10 text-warning border-warning/20",
                      selectedMarker.status === "active" && "bg-success/10 text-success border-success/20",
                      selectedMarker.status === "normal" && "bg-primary/10 text-primary border-primary/20"
                    )}>
                      {selectedMarker.status}
                    </span>
                    • {selectedMarker.type}
                  </p>
                </div>
                {selectedMarker.details && (
                  <p className="text-sm text-muted-foreground bg-background/50 px-3 py-2 rounded-lg border border-border">
                    {selectedMarker.details}
                  </p>
                )}
              </div>
              {selectedMarker.count && (
                <div className="text-right bg-primary/10 px-4 py-3 rounded-xl border border-primary/20">
                  <p className="text-3xl font-bold text-primary">{selectedMarker.count}</p>
                  <p className="text-xs text-muted-foreground font-semibold">Animals</p>
                </div>
              )}
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-4 w-full hover:bg-primary hover:text-primary-foreground transition-all"
              onClick={() => setSelectedMarker(null)}
            >
              Close Details
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
