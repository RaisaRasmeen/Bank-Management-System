import { Lock, Fingerprint, Eye } from "lucide-react";

const points = [
  {
    icon: Fingerprint,
    title: "Hashed credentials",
    description: "Passwords are never stored plain text. We use modern hashing and salting.",
  },
  {
    icon: Eye,
    title: "Role-based access",
    description: "Granular permissions keep customer and admin data strictly separated.",
  },
  {
    icon: Lock,
    title: "Encrypted data",
    description: "Sensitive information is encrypted at rest and in transit by default.",
  },
];

export function Security() {
  return (
    <section id="security" className="bg-navy py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-blue/20 text-accent-blue">
            <Lock className="h-7 w-7" />
          </div>
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-navy-foreground md:text-4xl">
            Security you can trust
          </h2>
          <p className="mt-4 text-navy-foreground/80">
            Protecting your money and data is our top priority. We follow industry best practices at every layer.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {points.map((point) => (
            <div
              key={point.title}
              className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-blue/20 text-accent-blue">
                <point.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy-foreground">{point.title}</h3>
              <p className="mt-2 text-sm text-navy-foreground/70">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
