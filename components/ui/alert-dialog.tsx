"use client";

import * as React from "react";

export function AlertDialog({
  open,
  onOpenChange,
  children,
}: {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactNode;
}) {
  if (!open) return null;

  return <>{children}</>;
}

export function AlertDialogContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg">
        {children}
      </div>
    </div>
  );
}

export function AlertDialogHeader({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div>{children}</div>;
}

export function AlertDialogTitle({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <h2 className="text-xl font-semibold">
      {children}
    </h2>
  );
}

export function AlertDialogDescription({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className="mt-2 text-sm text-gray-600">
      {children}
    </p>
  );
}

export function AlertDialogFooter({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4 flex justify-end gap-2">
      {children}
    </div>
  );
}

export function AlertDialogCancel(
  props: React.ButtonHTMLAttributes<HTMLButtonElement>
) {
  return (
    <button
      type="button"
      className="rounded border px-4 py-2"
      {...props}
    />
  );
}

export function AlertDialogAction(
  props: React.ButtonHTMLAttributes<HTMLButtonElement>
) {
  return (
    <button
      type="button"
      className="rounded bg-red-600 px-4 py-2 text-white"
      {...props}
    />
  );
}