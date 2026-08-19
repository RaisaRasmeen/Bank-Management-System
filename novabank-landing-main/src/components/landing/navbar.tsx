import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, Wallet } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Security", href: "#security" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link to="/" className="flex items-center gap-2 text-navy transition-opacity hover:opacity-80">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-blue text-accent-blue-foreground">
            <Wallet className="h-5 w-5" />
          </div>
          <span className="text-xl font-bold tracking-tight">RAI</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="outline" asChild className="border-accent-blue/30 text-navy hover:bg-accent-blue-subtle hover:text-accent-blue">
            <Link to="/login">Login</Link>
          </Button>
          <Button asChild className="bg-accent-blue text-accent-blue-foreground hover:bg-accent-blue/90">
            <Link to="/signup">Get Started</Link>
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon" aria-label="Open menu" className="text-navy">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[280px] bg-background">
            <div className="flex flex-col gap-6 pt-6">
              <div className="flex items-center gap-2 text-navy">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-blue text-accent-blue-foreground">
                  <Wallet className="h-5 w-5" />
                </div>
                <span className="text-xl font-bold tracking-tight">RAI</span>
              </div>

              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <SheetClose key={link.href} asChild>
                    <a
                      href={link.href}
                      className="text-base font-medium text-muted-foreground transition-colors hover:text-navy"
                    >
                      {link.label}
                    </a>
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-4 flex flex-col gap-3">
                <SheetClose asChild>
                  <Button variant="outline" asChild className="w-full border-accent-blue/30 text-navy hover:bg-accent-blue-subtle hover:text-accent-blue">
                    <Link to="/login">Login</Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button asChild className="w-full bg-accent-blue text-accent-blue-foreground hover:bg-accent-blue/90">
                    <Link to="/signup">Get Started</Link>
                  </Button>
                </SheetClose>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
