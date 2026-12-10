import type { Metadata } from "next";
import { NotFoundView } from "@/components/pages/NotFoundView";

export const metadata: Metadata = {
  title: "404 — Page introuvable / Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return <NotFoundView />;
}
