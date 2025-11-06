import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, Calendar } from "lucide-react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const feedData = [
  { date: "Mon", feed: 20 },
  { date: "Tue", feed: 18 },
  { date: "Wed", feed: 22 },
  { date: "Thu", feed: 24 },
  { date: "Fri", feed: 22 },
  { date: "Sat", feed: 20 },
  { date: "Sun", feed: 23 },
];

const environmentData = [
  { time: "00:00", temp: 18, rainfall: 0, humidity: 65 },
  { time: "04:00", temp: 16, rainfall: 2, humidity: 72 },
  { time: "08:00", temp: 20, rainfall: 5, humidity: 78 },
  { time: "12:00", temp: 26, rainfall: 0, humidity: 55 },
  { time: "16:00", temp: 24, rainfall: 0, humidity: 58 },
  { time: "20:00", temp: 20, rainfall: 1, humidity: 68 },
];

const performanceLog = [
  { date: "2025-10-26", goats: 47, feedEff: "92%", incidents: 1, mlAcc: "98%" },
  { date: "2025-10-25", goats: 47, feedEff: "89%", incidents: 2, mlAcc: "97%" },
  { date: "2025-10-24", goats: 46, feedEff: "91%", incidents: 0, mlAcc: "99%" },
  { date: "2025-10-23", goats: 46, feedEff: "88%", incidents: 3, mlAcc: "96%" },
  { date: "2025-10-22", goats: 45, feedEff: "90%", incidents: 1, mlAcc: "98%" },
];

export default function Reports() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Reports & Analytics</h1>
            <p className="text-muted-foreground mt-1">Comprehensive data analysis and performance metrics</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline" className="gap-2">
              <Calendar className="h-4 w-4" />
              Date Range
            </Button>
            <Button variant="default" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="feed" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
            <TabsTrigger value="feed">Feed Logs</TabsTrigger>
            <TabsTrigger value="environment">Environment</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>

          {/* Feed Logs Tab */}
          <TabsContent value="feed" className="space-y-6">
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle>Weekly Feed Distribution by Zone</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart data={feedData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" label={{ value: 'kg', angle: -90, position: 'insideLeft' }} />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--popover))", 
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "0.5rem"
                      }} 
                    />
                    <Legend />
                    <Bar dataKey="feed" fill="hsl(var(--primary))" name="feed" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle>Feed Summary Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 border border-border rounded-lg bg-background/50">
                    <p className="text-sm text-muted-foreground">Total Dispensed</p>
                    <p className="text-2xl font-bold text-foreground mt-1">168 kg</p>
                    <p className="text-xs text-success mt-1">↑ 12% from last week</p>
                  </div>
                  <div className="p-4 border border-border rounded-lg bg-background/50">
                    <p className="text-sm text-muted-foreground">Average per Zone</p>
                    <p className="text-2xl font-bold text-foreground mt-1">42 kg</p>
                    <p className="text-xs text-muted-foreground mt-1">Per week</p>
                  </div>
                  <div className="p-4 border border-border rounded-lg bg-background/50">
                    <p className="text-sm text-muted-foreground">Auto-Feed Events</p>
                    <p className="text-2xl font-bold text-foreground mt-1">23</p>
                    <p className="text-xs text-accent mt-1">ML optimized</p>
                  </div>
                  <div className="p-4 border border-border rounded-lg bg-background/50">
                    <p className="text-sm text-muted-foreground">Efficiency</p>
                    <p className="text-2xl font-bold text-foreground mt-1">91%</p>
                    <p className="text-xs text-success mt-1">Target: 85%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Environment Tab */}
          <TabsContent value="environment" className="space-y-6">
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle>24-Hour Environmental Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={350}>
                  <LineChart data={environmentData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--popover))", 
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "0.5rem"
                      }} 
                    />
                    <Legend />
                    <Line type="monotone" dataKey="temp" stroke="hsl(var(--destructive))" strokeWidth={2} name="Temperature (°C)" />
                    <Line type="monotone" dataKey="rainfall" stroke="hsl(var(--accent))" strokeWidth={2} name="Rainfall (mm)" />
                    <Line type="monotone" dataKey="humidity" stroke="hsl(var(--success))" strokeWidth={2} name="Humidity (%)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gradient-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">Avg Temperature</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">21°C</p>
                  <p className="text-sm text-muted-foreground mt-1">Range: 16-26°C</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">Total Rainfall</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">8 mm</p>
                  <p className="text-sm text-muted-foreground mt-1">Last 24 hours</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">Avg Humidity</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">66%</p>
                  <p className="text-sm text-muted-foreground mt-1">Optimal range</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <Card className="bg-gradient-card border-border">
              <CardHeader>
                <CardTitle>System Performance Log</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Goat Count</TableHead>
                        <TableHead>Feed Efficiency</TableHead>
                        <TableHead>Security Incidents</TableHead>
                        <TableHead>ML Accuracy</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {performanceLog.map((log, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{log.date}</TableCell>
                          <TableCell>{log.goats}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-success/10 text-success">
                              {log.feedEff}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {log.incidents === 0 ? (
                              <Badge variant="outline" className="bg-success/10 text-success">
                                None
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="bg-warning/10 text-warning">
                                {log.incidents}
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="bg-accent/10 text-accent">
                              {log.mlAcc}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-gradient-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">System Uptime</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-success">99.7%</p>
                  <p className="text-sm text-muted-foreground mt-1">Last 30 days</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-border">
                <CardHeader>
                  <CardTitle className="text-base">ML Detection Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-accent">97.6%</p>
                  <p className="text-sm text-muted-foreground mt-1">Goat vs Intruder accuracy</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
