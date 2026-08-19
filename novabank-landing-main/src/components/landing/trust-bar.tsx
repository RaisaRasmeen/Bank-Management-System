import { Shield, Zap, Clock, BadgePercent } from "lucide-react";

const items = [
  {
    icon: Shield,
    label: "Bank-grade security",
  },
  {
    icon: Zap,
    label: "Instant transfers",
  },
  {
    icon: Clock,
    label: "24/7 access",
  },
  {
    icon: BadgePercent,
    label: "Zero hidden fees",
  },
];

export function TrustBar() {
  return (
    <section className="border-b border-border/40 bg-background py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {items.map((item) => (
            <div key={item.label} className="flex items-center justify-center gap-3 text-navy">
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-blue/10 text-accent-blue">
                <item.icon className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
