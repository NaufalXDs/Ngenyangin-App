import React from "react";
import Card from "@/components/ui/Card.jsx";

export default function RecipeCardSkeleton() {
  return (
    <Card
      className="group overflow-hidden h-full flex flex-col animate-pulse bg-card"
      bodyClassName="flex flex-col flex-1"
    >
      <div className="relative h-48 overflow-hidden bg-muted -mx-6 -mt-6 mb-4" />

      <div className="space-y-2 mb-3">
        <div className="h-5 bg-muted rounded w-3/4" />
      </div>

      <div className="space-y-2 mb-6 flex-1">
        <div className="h-3.5 bg-muted rounded w-full" />
        <div className="h-3.5 bg-muted rounded w-5/6" />
        <div className="h-3.5 bg-muted rounded w-2/3" />
      </div>

      <div className="pt-4 flex items-center justify-between border-t border-border">
        <div className="h-3 bg-muted rounded w-24" />
        <div className="h-9 bg-muted rounded-[10px] w-32" />
      </div>
    </Card>
  );
}
