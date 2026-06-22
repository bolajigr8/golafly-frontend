import { Metadata } from "next";
import PlayerManagementClient from "./client";

export const metadata: Metadata = {
  title: "Football Player Management & Career Services | Golafly",
  description:
    "Manage and grow your football career with Golafly. From representation to opportunities, we support players at every stage of their journey.",
};

export default function PlayerManagementPage() {
  return <PlayerManagementClient />;
}
