import type { Metadata } from "next";
import AdminForm from "./AdminForm";

export const metadata: Metadata = {
  title: "Invitation Link Generator",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminForm />;
}
