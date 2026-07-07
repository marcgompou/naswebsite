import { notFound, redirect } from "next/navigation";
import { isLocale } from "@/lib/i18n";

/** Les événements sont regroupés sous la page Actualités. */
export default async function EvenementsRedirectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  redirect(`/${raw}/actualites`);
}
