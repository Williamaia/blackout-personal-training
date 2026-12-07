import { ProfileView } from "@/components/profile/profile-view";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Perfil" };

export default function PerfilPage() {
  return <ProfileView />;
}
