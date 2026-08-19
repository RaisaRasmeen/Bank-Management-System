import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="bg-accent-blue py-16 md:py-20">
      <div className="container mx-auto px-4 text-center md:px-6">
        <h2 className="text-3xl font-bold tracking-tight text-accent-blue-foreground md:text-4xl">
          Ready to take control of your banking?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-accent-blue-foreground/90">
          Join thousands of users who manage their money faster, safer, and smarter with RAI.
        </p>
        <Button
          size="lg"
          asChild
          className="mt-8 bg-navy px-8 text-base text-navy-foreground hover:bg-navy/90"
        >
          <Link to="/signup">
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
