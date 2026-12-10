import type { ReactNode } from "react";

export default function PageBody({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={className ? `page-body ${className}` : "page-body"}>{children}</div>;
}
