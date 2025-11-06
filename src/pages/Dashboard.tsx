import { AppLayout } from "@/components/layout/AppLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { InteractiveFarmMap } from "@/components/dashboard/InteractiveFarmMap";
import { WeatherWidget } from "@/components/dashboard/WeatherWidget";
import { FenceTensionMonitor } from "@/components/dashboard/FenceTensionMonitor";
import { FeedingProgressCard } from "@/components/dashboard/FeedingProgressCard";
import { Users, Shield, Activity, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const mockData = [
  { time: "00:00", feed: 85, temp: 22 },
  { time: "04:00", feed: 78, temp: 20 },
  { time: "08:00", feed: 72, temp: 24 },
  { time: "12:00", feed: 68, temp: 28 },
  { time: "16:00", feed: 65, temp: 26 },
  { time: "20:00", feed: 62, temp: 23 },
];

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Hero Header - Enhanced with animations */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 shadow-2xl border-2 border-primary/20">
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-4 bg-white/20 backdrop-blur-sm rounded-2xl animate-float">
                <Shield className="h-12 w-12 text-white" />
              </div>
              <div>
                <h1 className="text-5xl font-bold text-white mb-2">Smart Goat Farm</h1>
                <p className="text-white/90 text-xl">Real-time monitoring & intelligent livestock management</p>
              </div>
            </div>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <div className="h-3 w-3 bg-success rounded-full animate-pulse"></div>
                <span className="text-white font-semibold">All Systems Active</span>
              </div>
              <div className="text-white/80">Last updated: Just now</div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-40 -mt-40 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full -ml-32 -mb-32 animate-pulse" style={{ animationDelay: "1s" }}></div>
        </div>

        {/* Quick Stats - Interactive Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Livestock"
            value={17}
            icon={Users}
            trend={{ value: "2% from last week", positive: true }}
            status="success"
          />
          <StatCard
            title="Fence Status"
            value="Secure"
            icon={Shield}
            status="success"
          />
          <StatCard
            title="Active Alerts"
            value={3}
            icon={Activity}
            trend={{ value: "2 new today", positive: false }}
            status="warning"
          />
          <StatCard
            title="Auto-Feed"
            value="ON"
            icon={Zap}
            status="info"
          />
        </div>

        {/* Interactive Farm Map */}
        <InteractiveFarmMap />

        {/* Weather Widget */}
        <WeatherWidget />

        {/* Fence Tension Monitor */}
        <FenceTensionMonitor />

        {/* Feeding Progress */}
        <FeedingProgressCard />

        {/* Analytics Charts - Enhanced */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-gradient-card border-2 border-border shadow-xl hover:shadow-2xl hover-lift overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-1.5 bg-gradient-primary rounded-full"></div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Activity Trends</h3>
                  <p className="text-sm text-muted-foreground">Last 24 hours monitoring</p>
                </div>
              </div>
              <CardContent className="p-0">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockData}>
                    <defs>
                      <linearGradient id="colorFeed" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                    <XAxis 
                      dataKey="time" 
                      stroke="hsl(var(--muted-foreground))" 
                      style={{ fontSize: '0.875rem', fontWeight: '600' }}
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))" 
                      style={{ fontSize: '0.875rem', fontWeight: '600' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--popover))", 
                        border: "2px solid hsl(var(--primary))",
                        borderRadius: "1rem",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                        fontWeight: "600"
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="feed" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={4}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 3, r: 6 }}
                      activeDot={{ r: 8, strokeWidth: 3 }}
                      fill="url(#colorFeed)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </div>
          </Card>

          <Card className="bg-gradient-card border-2 border-border shadow-xl hover:shadow-2xl hover-lift overflow-hidden">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-1.5 bg-gradient-earth rounded-full"></div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Environment Monitor</h3>
                  <p className="text-sm text-muted-foreground">Temperature tracking</p>
                </div>
              </div>
              <CardContent className="p-0">
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={mockData}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                    <XAxis 
                      dataKey="time" 
                      stroke="hsl(var(--muted-foreground))"
                      style={{ fontSize: '0.875rem', fontWeight: '600' }}
                    />
                    <YAxis 
                      stroke="hsl(var(--muted-foreground))"
                      style={{ fontSize: '0.875rem', fontWeight: '600' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "hsl(var(--popover))", 
                        border: "2px solid hsl(var(--accent))",
                        borderRadius: "1rem",
                        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
                        fontWeight: "600"
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="temp" 
                      stroke="hsl(var(--accent))" 
                      strokeWidth={4}
                      dot={{ fill: "hsl(var(--accent))", strokeWidth: 3, r: 6 }}
                      activeDot={{ r: 8, strokeWidth: 3 }}
                      fill="url(#colorTemp)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
