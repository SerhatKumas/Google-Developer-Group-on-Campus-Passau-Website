import { Metadata } from "next";
import { getPartners, getCollaborationModels } from "@/services";
import { PartnersView } from "@/components/partners/PartnersView";

export const metadata: Metadata = {
  title: "Partners & Companies",
  description:
    "Collaborate with Google Developer Group on Campus Passau. Access high-performing talent in Computer Science, AI Engineering, and Technical Law at the University of Passau.",
};

export const revalidate = 60;

export default async function PartnersPage() {
  const [partners, models] = await Promise.all([
    getPartners(),
    getCollaborationModels(),
  ]);

  return <PartnersView partners={partners} models={models} />;
}
