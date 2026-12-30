import type { ReactNode } from "react";

import {
  QueryClientProvider
} from "@tanstack/react-query";

import { queryClient } from "./query-client";

import { Toaster } from "sonner";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({
  children
}: ProvidersProps) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}

      <Toaster
        position="top-right"
        richColors
        closeButton
      />
    </QueryClientProvider>
  );
}