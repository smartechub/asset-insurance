import { useClaims } from "@/hooks/use-claims";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "wouter";
import { 
  ArrowUpRight, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Plus, 
  Search
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

function StatsCard({ title, value, icon: Icon, trend, color }: any) {
  return (
    <div className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <h3 className="text-2xl font-bold mt-2 font-display">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="mt-4 flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 w-fit px-2 py-1 rounded-lg">
        <ArrowUpRight className="w-3 h-3 mr-1" />
        {trend}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { data: claims, isLoading } = useClaims();

  // Simple aggregation for stats
  const totalClaims = claims?.length || 0;
  const pendingClaims = claims?.filter(c => c.claimStatus === "Pending").length || 0;
  const holdClaims = claims?.filter(c => c.claimStatus === "Hold").length || 0;
  const totalPayable = claims?.reduce((acc, curr) => acc + Number(curr.payableAmount || 0), 0) || 0;

  // Mock data for chart
  const chartData = [
    { name: 'Mon', claims: 4 },
    { name: 'Tue', claims: 3 },
    { name: 'Wed', claims: 7 },
    { name: 'Thu', claims: 2 },
    { name: 'Fri', claims: 6 },
    { name: 'Sat', claims: 1 },
    { name: 'Sun', claims: 0 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-display">Dashboard</h2>
          <p className="text-muted-foreground mt-1">Overview of asset insurance claims.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/new-claim">
            <button className="inline-flex items-center justify-center rounded-xl text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 shadow-lg shadow-primary/20 hover:shadow-primary/30">
              <Plus className="mr-2 h-4 w-4" />
              New Claim
            </button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
          title="Total Claims" 
          value={isLoading ? "-" : totalClaims} 
          icon={CheckCircle2}
          trend="+12% from last month"
          color="bg-primary/10 text-primary"
        />
        <StatsCard 
          title="Pending Approval" 
          value={isLoading ? "-" : pendingClaims}
          icon={Clock}
          trend="+4 new today"
          color="bg-amber-50 text-amber-600"
        />
        <StatsCard 
          title="On Hold" 
          value={isLoading ? "-" : holdClaims}
          icon={AlertCircle}
          trend="Requires attention"
          color="bg-rose-50 text-rose-600"
        />
        <StatsCard 
          title="Total Payable" 
          value={isLoading ? "-" : `$${totalPayable.toFixed(2)}`}
          icon={ArrowUpRight}
          trend="updated just now"
          color="bg-emerald-50 text-emerald-600"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-7">
        <div className="col-span-4 bg-card rounded-2xl border border-border p-6 shadow-sm">
          <h3 className="font-semibold text-lg mb-6 font-display">Claims Overview</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}`}
                />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar 
                  dataKey="claims" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]} 
                  barSize={32}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-3 bg-card rounded-2xl border border-border p-6 shadow-sm flex flex-col">
          <h3 className="font-semibold text-lg mb-4 font-display">Recent Activity</h3>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {isLoading ? (
              <div className="space-y-4">
                {[1,2,3].map(i => (
                  <div key={i} className="h-16 bg-muted/50 rounded-lg animate-pulse" />
                ))}
              </div>
            ) : claims?.slice(0, 5).map((claim) => (
              <div key={claim.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground font-bold text-sm">
                    {claim.employeeName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{claim.employeeName}</p>
                    <p className="text-xs text-muted-foreground">{claim.assetType} • {claim.inventoryNo}</p>
                  </div>
                </div>
                <StatusBadge status={claim.claimStatus} />
              </div>
            ))}
            
            {claims?.length === 0 && (
              <div className="text-center py-10 text-muted-foreground">
                <p>No activity yet.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <h3 className="font-semibold text-lg font-display">All Claims</h3>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search claims..." className="pl-9 bg-muted/30 border-transparent focus:bg-background focus:border-primary" />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/30 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Asset Info</th>
                <th className="px-6 py-4">Damage Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                 <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">Loading data...</td></tr>
              ) : claims?.map((claim) => (
                <tr key={claim.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{claim.employeeName}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span>{claim.assetType}</span>
                      <span className="text-xs text-muted-foreground">{claim.serialNo}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{new Date(claim.damageDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-mono font-medium">${Number(claim.payableAmount).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={claim.claimStatus} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary hover:text-primary/80 font-medium text-xs">View Details</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
