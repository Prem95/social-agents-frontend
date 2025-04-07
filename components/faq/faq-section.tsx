"use client";

import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger 
} from "@/components/ui/accordion";

interface FaqSectionProps {
  title: string;
  questions: {
    question: string;
    answer: string;
  }[];
}

export function FaqSection({ title, questions }: FaqSectionProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-heading">{title}</h2>
      <Accordion type="single" collapsible className="w-full">
        {questions.map((faq, i) => (
          <AccordionItem key={i} value={`${title}-${i}`}>
            <AccordionTrigger className="text-left">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent>
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}