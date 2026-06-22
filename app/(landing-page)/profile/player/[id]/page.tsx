import type { Metadata } from "next";
import PlayerProfileClient from "./client";

export const metadata: Metadata = {
  title: "Player Profile | Golafly",
  description: "View player profile details, stats, and highlights.",
};

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PlayerProfilePage({ params }: Props) {
  const { id } = await params;
  return <PlayerProfileClient id={id} />;
}
