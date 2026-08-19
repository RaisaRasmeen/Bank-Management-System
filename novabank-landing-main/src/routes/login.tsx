import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Login — RAI" },
      { name: "description", content: "Log in to your RAI banking account." },
      { property: "og:title", content: "Login — RAI" },
      { property: "og:description", content: "Log in to your RAI banking account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-navy-subtle/20 px-4">
      <div className="w-full max-w-md rounded-2xl border border-border/40 bg-card p-8 shadow-lg">
        <h1 className="text-2xl font-bold text-navy">Log in to RAI</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This is a placeholder login page. Authentication will be wired here later.
        </p>

        <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-navy">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent-blue"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-navy">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent-blue"
            />
          </div>
          <Button className="w-full bg-accent-blue text-accent-blue-foreground hover:bg-accent-blue/90">
            Continue
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="font-medium text-accent-blue hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
