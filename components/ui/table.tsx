import * as React from "react";

export function Table({
  className = "",
  children,
}: React.HTMLAttributes<HTMLTableElement>) {
  return (
    <div className="w-full overflow-auto">
      <table className={`w-full caption-bottom text-sm ${className}`}>
        {children}
      </table>
    </div>
  );
}

export function TableHeader({
  children,
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead>{children}</thead>;
}

export function TableBody({
  children,
}: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody>{children}</tbody>;
}

export function TableRow({
  className = "",
  children,
}: React.HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={`border-b ${className}`}>{children}</tr>;
}

export function TableHead({
  className = "",
  children,
}: React.ThHTMLAttributes<HTMLTableCellElement>) {
  return (
    <th className={`h-12 px-4 text-left font-medium ${className}`}>
      {children}
    </th>
  );
}

export function TableCell({
  className = "",
  children,
}: React.TdHTMLAttributes<HTMLTableCellElement>) {
  return (
    <td className={`p-4 ${className}`}>
      {children}
    </td>
  );
}