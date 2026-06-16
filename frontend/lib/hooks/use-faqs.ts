"use client";

import useSWR from "swr";
import { fetcher } from "../api";
import { useSession } from "next-auth/react";

export interface Faq {
  id: string;
  question: string;
  answer: string;
  isActive: boolean;
  createdAt: string;
}

export function useFaqs() {
  const { data: session } = useSession();
  const token = session?.accessToken;

  const { data, error, isLoading, mutate } = useSWR<Faq[]>(
    token ? ["/api/faq/active", token] : null,
    fetcher,
    { revalidateOnFocus: false }
  );

  return {
    faqs: data ?? [],
    isLoading,
    error,
    mutate,
  };
}
