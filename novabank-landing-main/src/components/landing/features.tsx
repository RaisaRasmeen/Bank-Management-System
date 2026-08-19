import { ArrowRightLeft, Banknote, History, LayoutDashboard } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: ArrowRightLeft,
    title: "Instant Transfers",
    description: "Move money between accounts securely and atomically, with real-time balance updates.",
  },
  {
    icon: Banknote,
    title: "Loan Management",
    description: "Apply and track loan approval status in real time, all from one dashboard.",
  },
  {
    icon: History,
    title: "Full Transaction History",
    description: "Filterable, searchable record of every transaction, exportable anytime.",
  },
  {
    icon: LayoutDashboard,
    title: "Admin Oversight",
    description: "Role-based dashboards for full account visibility and operational control.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy md:text-4xl">
            Everything you need to bank smarter
          </h2>
          <p className="mt-4 text-muted-foreground">
            A complete toolkit for modern banking — from everyday transfers to long-term loans.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group border-border/40 bg-card transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <CardHeader>
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-blue/10 text-accent-blue transition-colors group-hover:bg-accent-blue group-hover:text-accent-blue-foreground">
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="mt-4 text-navy">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
