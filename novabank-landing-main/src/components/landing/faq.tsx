import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is RAI?",
    answer:
      "RAI is a modern banking management system that lets individuals and teams manage accounts, transfers, loans, and transaction history in one secure place.",
  },
  {
    question: "Is RAI a real bank?",
    answer:
      "No. RAI is a banking management web application built as a demo/placeholder product. It does not hold real money or connect to live banking infrastructure.",
  },
  {
    question: "How secure is my data?",
    answer:
      "We use hashed credentials, role-based access controls, and encryption at rest and in transit to protect your information.",
  },
  {
    question: "Can I apply for a loan through RAI?",
    answer:
      "Yes — the loan management feature lets you submit applications and track approval status in real time.",
  },
  {
    question: "Is there a mobile app?",
    answer:
      "The web app is fully responsive, so it works great on mobile browsers. A native app is not included in this demo.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy md:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-muted-foreground">
            Everything you need to know about getting started with RAI.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-2xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-border/60">
                <AccordionTrigger className="text-left text-navy hover:text-accent-blue hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
