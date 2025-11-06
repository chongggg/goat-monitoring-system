import { AppLayout } from "@/components/layout/AppLayout";
import { CameraFeed } from "@/components/dashboard/CameraFeed";
import { SensorCard } from "@/components/security/SensorCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Activity, Radio, Cable, AlertTriangle, CheckCircle, Bell } from "lucide-react";
import { toast } from "sonner";

import cameraNorth from "@/assets/camera-north.jpg";
import cameraSouth from "@/assets/camera-south.jpg";
import cameraEast from "@/assets/camera-east.jpg";
import cameraWest from "@/assets/camera-west.jpg";

const intrusions = [
  { time: "14:32", zone: "East", type: "Unauthorized Entry", severity: "error", details: "Intruder detected at east fence perimeter", classification: "intruder" },
  { time: "11:20", zone: "North", type: "Goat Escape", severity: "warning", details: "Fence tension indicates goat escape attempt", classification: "escape" },
  { time: "09:15", zone: "West", type: "Allowed Access", severity: "success", details: "Authorized personnel entry - Gate 3", classification: "authorized" },
  { time: "08:05", zone: "South", type: "Unauthorized Entry", severity: "error", details: "Unidentified movement with fence breach", classification: "intruder" },
];

export default function Security() {
  const handleAcknowledge = (zone: string) => {
    toast.info(`Alert acknowledged for ${zone} zone`);
  };

  const handleActivateAlarm = () => {
    toast.error("Perimeter alarm activated!", {
      description: "All zones are now on high alert"
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Security System</h1>
            <p className="text-muted-foreground mt-1">Real-time perimeter monitoring and threat detection</p>
          </div>
          <Button variant="destructive" onClick={handleActivateAlarm} className="gap-2 w-full sm:w-auto">
            <Bell className="h-4 w-4" />
            Activate Alarm
          </Button>
        </div>

        {/* Camera Feeds */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">ML Camera Surveillance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <CameraFeed zone="North" imageUrl={cameraNorth} status="active" />
            <CameraFeed zone="South" imageUrl={cameraSouth} status="active" />
            <CameraFeed zone="East" imageUrl={cameraEast} status="active" />
            <CameraFeed zone="West" imageUrl={cameraWest} status="active" />
          </div>
        </div>

        {/* Sensor Readings */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Sensor Status</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <SensorCard
              title="Vibration"
              icon={Activity}
              value="0.3"
              unit="g-force"
              status="normal"
              zone="North"
            />
            <SensorCard
              title="Motion"
              icon={Radio}
              value="12"
              unit="events/hr"
              status="normal"
              zone="South"
            />
            <SensorCard
              title="Wire Tension"
              icon={Cable}
              value="45"
              unit="N"
              status="warning"
              zone="East"
            />
            <SensorCard
              title="Vibration"
              icon={Activity}
              value="0.8"
              unit="g-force"
              status="alert"
              zone="West"
            />
          </div>
        </div>

        {/* Intrusion Alerts */}
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Fence Activity & Access Log</span>
              <Badge variant="outline" className="text-xs bg-destructive/10 text-destructive">
                2 Alerts • 1 Authorized
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {intrusions.map((intrusion, index) => (
                <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 border border-border rounded-lg bg-background/50 hover:shadow-md transition-smooth">
                  <div className="flex items-start gap-3">
                    {intrusion.severity === "error" ? (
                      <AlertTriangle className="h-5 w-5 text-destructive shrink-0 mt-0.5" />
                    ) : intrusion.severity === "success" ? (
                      <CheckCircle className="h-5 w-5 text-success shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-foreground">{intrusion.type}</span>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            intrusion.classification === "authorized" 
                              ? "bg-success/10 text-success border-success/20" 
                              : intrusion.classification === "intruder"
                              ? "bg-destructive/10 text-destructive border-destructive/20"
                              : "bg-warning/10 text-warning border-warning/20"
                          }`}
                        >
                          {intrusion.zone}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{intrusion.time}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{intrusion.details}</p>
                    </div>
                  </div>
                  {intrusion.classification !== "authorized" && (
                    <div className="flex gap-2 sm:shrink-0">
                      <Button size="sm" variant="outline" onClick={() => handleAcknowledge(intrusion.zone)}>
                        Acknowledge
                      </Button>
                      <Button size="sm" variant="default">
                        View
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-card border-border">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-success/10 rounded-lg">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">ML Detection</p>
                <p className="text-xl font-bold text-foreground">Active</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-success/10 rounded-lg">
                <CheckCircle className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">All Cameras</p>
                <p className="text-xl font-bold text-foreground">Online</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border">
            <CardContent className="p-6 flex items-center gap-4">
              <div className="p-3 bg-warning/10 rounded-lg">
                <AlertTriangle className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Sensor Status</p>
                <p className="text-xl font-bold text-foreground">1 Warning</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
