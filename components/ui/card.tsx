
import * as React from "react";

export function Card({ children, className = "" }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`rounded-xl border bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`p-5 ${className}`}>
      {children}
    </div>
  );
}
