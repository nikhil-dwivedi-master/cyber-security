"use client";

import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: { icon: React.ReactNode; text: string }[];
  direction?: "left" | "right";
  className?: string;
}

export function Marquee({ items, direction = "left", className }: MarqueeProps) {
  const allItems = [...items, ...items];
  const animationClass = direction === "right" ? "marquee-right" : "marquee";

  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-secondary to-transparent z-10"></div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-secondary to-transparent z-10"></div>
      <div className={cn("flex whitespace-nowrap", animationClass)}>
        {allItems.map((item, index) => (
          <div key={index} className="flex items-center gap-4 mx-6 text-lg font-medium">
            <div className="text-primary">{item.icon}</div>
            <span>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
