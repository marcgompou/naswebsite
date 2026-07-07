import { redirect } from "next/navigation";
import { defaultLocale } from "@/lib/i18n";

/** Redirige / vers la locale par défaut (complète proxy.ts). */
export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
