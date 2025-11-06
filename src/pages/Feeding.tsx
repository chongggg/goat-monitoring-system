import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

const centralFeedData = {
  level: 68,
  capacity: "200kg",
  remaining: "136kg",
  lastFed: "2 hours ago",
  nextScheduled: "6:00 AM tomorrow"
};

const feedLog = [
  { time: "14:30", amount: "15kg", trigger: "Manual", status: "completed" },
  { time: "12:15", amount: "20kg", trigger: "Auto (Rainfall)", status: "completed" },
  { time: "10:45", amount: "18kg", trigger: "Auto (Drought)", status: "completed" },
  { time: "08:20", amount: "22kg", trigger: "Scheduled", status: "completed" },
  { time: "06:00", amount: "25kg", trigger: "Scheduled", status: "completed" },
];

export default function Feeding() {
  const handleFeedNow = () => {
    toast.success("Central feeding system activated", {
      description: "Dispensing 20kg of feed to all zones..."
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Centralized Feeding System</h1>
          <p className="text-muted-foreground mt-1">Monitor and control automated feeding from a single control panel</p>
        </div>

        {/* Auto-Feed Control */}
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle>Automated Feeding Controls</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background/50">
              <div className="space-y-1">
                <Label htmlFor="auto-feed" className="text-base font-medium">
                  Weather-Based Auto-Feed
                </Label>
                <p className="text-sm text-muted-foreground">
                  Automatically dispense feed when rainfall is detected
                </p>
              </div>
              <Switch id="auto-feed" defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background/50">
              <div className="space-y-1">
                <Label htmlFor="drought-feed" className="text-base font-medium">
                  Drought Compensation
                </Label>
                <p className="text-sm text-muted-foreground">
                  Increase feed portions during dry periods
                </p>
              </div>
              <Switch id="drought-feed" />
            </div>

            <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background/50">
              <div className="space-y-1">
                <Label htmlFor="ml-optimize" className="text-base font-medium">
                  ML-Based Optimization
                </Label>
                <p className="text-sm text-muted-foreground">
                  Use machine learning to optimize feed schedules
                </p>
              </div>
              <Switch id="ml-optimize" defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Central Feed Status */}
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle>Feed Storage</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Feed Level</span>
                    <span className={`font-bold text-xl ${
                      centralFeedData.level > 60 ? "text-success" : 
                      centralFeedData.level > 30 ? "text-warning" : 
                      "text-destructive"
                    }`}>{centralFeedData.level}%</span>
                  </div>
                  <div className="relative h-4 w-full bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all ${
                        centralFeedData.level > 60 ? "bg-success" : 
                        centralFeedData.level > 30 ? "bg-warning" : 
                        "bg-destructive"
                      }`}
                      style={{ width: `${centralFeedData.level}%` }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Total Capacity</p>
                    <p className="text-lg font-bold text-foreground">{centralFeedData.capacity}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Remaining</p>
                    <p className="text-lg font-bold text-foreground">{centralFeedData.remaining}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Last Fed</p>
                    <p className="text-sm font-medium text-foreground">{centralFeedData.lastFed}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground">Next Scheduled</p>
                    <p className="text-sm font-medium text-foreground">{centralFeedData.nextScheduled}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-center">
                <Button onClick={handleFeedNow} size="lg" className="w-full md:w-auto px-12 py-6 text-lg">
                  Manual Feed Now
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Feed Log */}
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle>Recent Feed Log</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Trigger</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feedLog.map((log, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{log.time}</TableCell>
                      <TableCell>{log.amount}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="text-xs">
                          {log.trigger}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="default" className="text-xs bg-success">
                          {log.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
