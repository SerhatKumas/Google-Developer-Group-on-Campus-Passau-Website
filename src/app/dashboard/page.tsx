import { Metadata } from "next";
import { DashboardView } from "@/components/dashboard/DashboardView";

export const metadata: Metadata = {
  title: "Member & Leadership Dashboard",
  description:
    "Unified dashboard portal for active members, executive leads, and ecosystem partners at Google Developer Group on Campus Passau.",
};

export default function DashboardPage() {
  return <DashboardView />;
}
