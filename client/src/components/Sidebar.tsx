import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  FilePlus, 
  ShieldCheck, 
  Settings, 
  LogOut,
  Files
} from "lucide-react";
import { cn } from "@/lib/utils";

export function Sidebar() {
  const [location] = useLocation();

  const links = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard },
    { href: "/new-claim", label: "New Claim", icon: FilePlus },
    { href: "/claims", label: "All Claims", icon: Files },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col hidden md:flex">
      <div className="p-6 flex items-center gap-3 border-b border-border/50">
        <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/25">
          <ShieldCheck className="text-primary-foreground w-6 h-6" />
        </div>
        <div>
          <h1 className="font-display font-bold text-lg leading-tight">AssetGuard</h1>
          <p className="text-xs text-muted-foreground">Insurance Portal</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <p className="px-4 text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Menu</p>
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            <div
              className={cn(
                "sidebar-link cursor-pointer",
                location === link.href ? "sidebar-link-active" : "sidebar-link-inactive"
              )}
            >
              <link.icon className="w-5 h-5" />
              <span>{link.label}</span>
            </div>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-border/50">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
