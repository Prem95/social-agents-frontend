"use client";

import { useState } from "react";
import { FaqSearch } from "./faq-search";
import { FaqSection } from "./faq-section";
import { faqCategories } from "@/config/faq";

export function FaqContent() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCategories = faqCategories
    .map(category => ({
      title: category.title,
      questions: category.questions.filter(
        q => q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
             q.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter(category => category.questions.length > 0);

  return (
    <div className="space-y-8">
      <div className="max-w-md mx-auto">
        <FaqSearch value={searchQuery} onChange={setSearchQuery} />
      </div>
      
      {filteredCategories.length > 0 ? (
        <div className="space-y-12">
          {filteredCategories.map((category, i) => (
            <FaqSection
              key={i}
              title={category.title}
              questions={category.questions}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted-foreground">
          No results found for &quot;{searchQuery}&quot;
        </div>
      )}
    </div>
  );
}