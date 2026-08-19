import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CreditCard, Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-subtle/30 py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-accent-blue/20 bg-accent-blue/10 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-blue opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-blue" />
              </span>
              <span className="text-xs font-medium text-accent-blue">Banking reimagined</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-navy md:text-5xl lg:text-6xl">
              Banking that just works.
            </h1>

            <p className="max-w-lg text-lg text-muted-foreground md:text-xl">
              Manage accounts, transfers, and loans in one secure place. Built for people who expect more from their bank.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                asChild
                className="bg-accent-blue px-6 text-base text-accent-blue-foreground hover:bg-accent-blue/90"
              >
                <Link to="/signup">
                  Create Account
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-accent-blue/30 px-6 text-base text-navy hover:bg-accent-blue-subtle hover:text-accent-blue"
              >
                <Link to="/signup">View Demo</Link>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground">
              No hidden fees. No paperwork. Start in under two minutes.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
            <div className="absolute -inset-4 rounded-3xl bg-accent-blue/10 blur-3xl" />
            <div className="relative rounded-2xl border border-border/60 bg-card p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent-blue/10 text-accent-blue">
                    <Wallet className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Total Balance</p>
                    <p className="text-2xl font-bold text-navy">$24,850.00</p>
                  </div>
                </div>
                <CreditCard className="h-6 w-6 text-muted-foreground" />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-navy-subtle/40 p-4">
                  <p className="text-xs text-muted-foreground">Income</p>
                  <p className="mt-1 font-semibold text-navy">+$4,250.00</p>
                </div>
                <div className="rounded-xl bg-navy-subtle/40 p-4">
                  <p className="text-xs text-muted-foreground">Expenses</p>
                  <p className="mt-1 font-semibold text-navy">-$1,120.00</p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm font-medium text-navy">Recent Transactions</p>
                <div className="mt-3 space-y-3">
                  {[
                    { name: "Salary Deposit", date: "Today, 09:41 AM", amount: "+$4,250.00", positive: true },
                    { name: "Electric Bill", date: "Yesterday, 04:20 PM", amount: "-$120.00", positive: false },
                    { name: "Grocery Store", date: "Aug 17, 02:15 PM", amount: "-$85.40", positive: false },
                  ].map((tx) => (
                    <div key={tx.name} className="flex items-center justify-between rounded-lg bg-background p-3">
                      <div className="flex items-center gap-3">
                        <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${tx.positive ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>
                          <ArrowUpRight className={`h-4 w-4 ${tx.positive ? "" : "rotate-180"}`} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-navy">{tx.name}</p>
                          <p className="text-xs text-muted-foreground">{tx.date}</p>
                        </div>
                      </div>
                      <p className={`text-sm font-semibold ${tx.positive ? "text-green-600" : "text-navy"}`}>
                        {tx.amount}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
