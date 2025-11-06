import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Save, UserPlus } from "lucide-react";
import { toast } from "sonner";

export default function Settings() {
  const handleSave = () => {
    toast.success("Settings saved successfully", {
      description: "All configurations have been updated"
    });
  };

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">System Settings</h1>
            <p className="text-muted-foreground mt-1">Configure sensors, ML models, and notifications</p>
          </div>
          <Button onClick={handleSave} className="gap-2 w-full sm:w-auto">
            <Save className="h-4 w-4" />
            Save Changes
          </Button>
        </div>

        {/* Sensor Calibration */}
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle>Sensor Calibration</CardTitle>
            <CardDescription>Adjust sensitivity thresholds for fence sensors</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="vibration-threshold">Vibration Threshold</Label>
                <span className="text-sm text-muted-foreground">0.5 g-force</span>
              </div>
              <Slider id="vibration-threshold" defaultValue={[50]} max={100} step={1} />
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="motion-sensitivity">Motion Sensitivity</Label>
                <span className="text-sm text-muted-foreground">High</span>
              </div>
              <Slider id="motion-sensitivity" defaultValue={[75]} max={100} step={1} />
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="wire-tension">Wire Tension Limit</Label>
                <span className="text-sm text-muted-foreground">50 N</span>
              </div>
              <Slider id="wire-tension" defaultValue={[60]} max={100} step={1} />
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="temp-alert">Temperature Alert Level</Label>
                <span className="text-sm text-muted-foreground">28°C</span>
              </div>
              <Slider id="temp-alert" defaultValue={[70]} max={100} step={1} />
            </div>
          </CardContent>
        </Card>

        {/* ML Configuration */}
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle>ML Model Settings</CardTitle>
            <CardDescription>Configure machine learning detection parameters</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="detection-threshold">Detection Confidence Threshold</Label>
                <span className="text-sm text-muted-foreground">85%</span>
              </div>
              <Slider id="detection-threshold" defaultValue={[85]} max={100} step={1} />
              <p className="text-xs text-muted-foreground">
                Minimum confidence level for goat vs. intruder classification
              </p>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label htmlFor="frame-rate">Camera Frame Rate</Label>
                <span className="text-sm text-muted-foreground">15 fps</span>
              </div>
              <Slider id="frame-rate" defaultValue={[50]} max={100} step={1} />
              <p className="text-xs text-muted-foreground">
                Higher frame rates improve detection but increase processing load
              </p>
            </div>

            <Separator />

            <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background/50">
              <div className="space-y-1">
                <Label htmlFor="auto-retrain">Automatic Model Retraining</Label>
                <p className="text-sm text-muted-foreground">
                  Periodically retrain ML models with new data
                </p>
              </div>
              <Switch id="auto-retrain" defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <CardTitle>Notification Preferences</CardTitle>
            <CardDescription>Choose how you want to receive alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background/50">
              <div className="space-y-1">
                <Label htmlFor="email-notif">Email Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive alerts via email
                </p>
              </div>
              <Switch id="email-notif" defaultChecked />
            </div>

            <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background/50">
              <div className="space-y-1">
                <Label htmlFor="sms-notif">SMS Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive critical alerts via SMS
                </p>
              </div>
              <Switch id="sms-notif" />
            </div>

            <div className="flex items-center justify-between p-4 border border-border rounded-lg bg-background/50">
              <div className="space-y-1">
                <Label htmlFor="push-notif">Push Notifications</Label>
                <p className="text-sm text-muted-foreground">
                  Receive in-app notifications
                </p>
              </div>
              <Switch id="push-notif" defaultChecked />
            </div>

            <Separator />

            <div className="space-y-3">
              <Label htmlFor="email-input">Notification Email</Label>
              <Input id="email-input" type="email" placeholder="admin@goatfarm.com" defaultValue="admin@goatfarm.com" />
            </div>

            <div className="space-y-3">
              <Label htmlFor="phone-input">SMS Phone Number</Label>
              <Input id="phone-input" type="tel" placeholder="+1 (555) 000-0000" />
            </div>
          </CardContent>
        </Card>

        {/* User Management */}
        <Card className="bg-gradient-card border-border">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage access and permissions</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <UserPlus className="h-4 w-4" />
                Add User
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">John Clarence M. Miranda</TableCell>
                    <TableCell>jjohnclarencemiranda382@gmail.com</TableCell>
                    <TableCell>
                      <Badge variant="default">Administrator</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-success/10 text-success">Active</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Piolo Alba</TableCell>
                    <TableCell>albapiolo@gmail.com</TableCell>
                    <TableCell>
                      <Badge variant="secondary">Fixer Man</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-success/10 text-success">Active</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Json Villanueva</TableCell>
                    <TableCell>json@gmail.com</TableCell>
                    <TableCell>
                      <Badge variant="outline">Operator</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className="bg-success/10 text-success">Active</Badge>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
