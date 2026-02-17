import { useClaims } from "@/hooks/use-claims";
import { StatusBadge } from "@/components/StatusBadge";
import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";
import { useState } from "react";

export default function ClaimsList() {
  const { data: claims, isLoading } = useClaims();
  const [search, setSearch] = useState("");

  const filteredClaims = claims?.filter(c => 
    c.employeeName.toLowerCase().includes(search.toLowerCase()) || 
    c.employeeId.toLowerCase().includes(search.toLowerCase()) ||
    c.inventoryNo.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight font-display">All Claims</h2>
          <p className="text-muted-foreground mt-1">Manage and track all insurance claims.</p>
        </div>
        <Link href="/new-claim">
          <button className="inline-flex items-center justify-center rounded-xl text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 shadow-lg shadow-primary/20">
            <Plus className="mr-2 h-4 w-4" />
            New Claim
          </button>
        </Link>
      </div>

      <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
        <div className="p-6 border-b border-border bg-muted/5">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by Employee, ID, or Inventory No..." 
              className="pl-9 bg-background"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/30 text-muted-foreground font-medium border-b border-border">
              <tr>
                <th className="px-6 py-4">Claim ID</th>
                <th className="px-6 py-4">Employee</th>
                <th className="px-6 py-4">Asset Info</th>
                <th className="px-6 py-4">Damage Date</th>
                <th className="px-6 py-4">Payable</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">File Charge</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                 <tr><td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">Loading claims...</td></tr>
              ) : filteredClaims.length === 0 ? (
                <tr><td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">No claims found.</td></tr>
              ) : filteredClaims.map((claim) => (
                <tr key={claim.id} className="hover:bg-muted/20 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs text-muted-foreground">#{claim.id.toString().padStart(4, '0')}</td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-medium text-foreground">{claim.employeeName}</p>
                      <p className="text-xs text-muted-foreground">{claim.employeeId}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span>{claim.assetType}</span>
                      <span className="text-xs text-muted-foreground">{claim.inventoryNo}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{new Date(claim.damageDate).toLocaleDateString()}</td>
                  <td className="px-6 py-4 font-mono font-medium">${Number(claim.payableAmount).toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={claim.claimStatus} />
                  </td>
                  <td className="px-6 py-4">
                     <StatusBadge status={claim.employeeFileChargeStatus} type="charge" />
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
