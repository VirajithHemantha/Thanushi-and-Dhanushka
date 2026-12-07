// Personalised invitation: /{guestName}?p={prefix} — links are made on /admin.

import type { Metadata } from "next";
import Invitation from "../components/Invitation";
import { invitation as inv } from "../data";
import { displayNameFromUrl } from "../guest";

type Props = {
  params: Promise<{ guest: string }>;
  searchParams: Promise<{ p?: string | string[] }>;
};

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const name = displayNameFromUrl((await params).guest, (await searchParams).p);
  const title = `${inv.bride} & ${inv.groom} — Wedding Invitation`;
  return {
    title: name ? `${title} for ${name}` : title,
    // personal links shouldn't show up in search engines
    robots: { index: false, follow: false },
  };
}

export default async function GuestPage({ params, searchParams }: Props) {
  const name = displayNameFromUrl((await params).guest, (await searchParams).p);
  return (
    <>
      <h1 className="sr-only">{`Wedding invitation of ${inv.bride} and ${inv.groom}${name ? ` for ${name}` : ""}`}</h1>
      <Invitation guest={name} />
    </>
  );
}
