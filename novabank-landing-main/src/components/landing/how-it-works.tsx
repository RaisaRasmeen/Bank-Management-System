import { UserPlus, Banknote, PiggyBank } from "lucide-react";

const steps = [
  {
    step: 1,
    icon: UserPlus,
    title: "Create your account",
    description: "Sign up in minutes with secure identity verification.",
  },
  {
    step: 2,
    icon: Banknote,
    title: "Fund it",
    description: "Link a bank or deposit funds to get started instantly.",
  },
  {
    step: 3,
    icon: PiggyBank,
    title: "Transfer, save, or apply",
    description: "Send money, track spending, or apply for a loan — all in one app.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-navy-subtle/20 py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy md:text-4xl">How it works</h2>
          <p className="mt-4 text-muted-foreground">
            Get started in three simple steps and take control of your finances today.
          </p>
        </div>

        <div className="mt-12">
          <div className="relative grid gap-8 md:grid-cols-3">
            {/* Connecting line - desktop only */}
            <div className="absolute left-1/2 top-8 hidden h-0.5 w-[calc(66.666%-4rem)] -translate-x-1/2 bg-accent-blue/20 md:block" />

            {steps.map((item) => (
              <div key={item.step} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-full bg-accent-blue text-accent-blue-foreground shadow-lg shadow-accent-blue/20">
                  <item.icon className="h-7 w-7" />
                </div>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-accent-blue">Step {item.step}</p>
                  <h3 className="mt-1 text-lg font-bold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
