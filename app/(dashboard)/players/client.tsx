"use client";

import React, { useMemo, useState } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import { Download, Eye, Loader2, Search, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ReusableTab } from "@/components/shared/ReusableTab";
import CustomTable from "@/components/shared/CustomTable";
import { FetchLoadingAndEmptyState } from "@/components/shared/FetchLoadinAndEmptyState";
import { CustomTableSkeleton } from "@/components/shared/CustomTableSkeleton";
import CustomTableEmptyState from "@/components/shared/CustomTableEmptyState";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import PlayerSheetTabs from "@/components/dashboard/players/player-sheet-tabs";
import { useGetPlayers, useDeletePlayer } from "@/hooks/use-players";
import { downloadPlayerProfile, type ApiPlayer } from "@/services/players";

export default function PlayersClient() {
  const { data: players = [], isLoading } = useGetPlayers();
  const { mutate: deletePlayer, isPending: isDeleting } = useDeletePlayer();

  const [selected, setSelected] = useState<ApiPlayer | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<ApiPlayer | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  const handleDownload = async (player: ApiPlayer) => {
    setDownloadingId(player.id);
    try {
      await downloadPlayerProfile(player.id);
    } catch (err) {
      console.error("Profile download failed", err);
      toast.error("Could not download profile. Please try again.");
    } finally {
      setDownloadingId(null);
    }
  };

  const handleViewDetails = (player: ApiPlayer) => {
    setSelected(player);
    setIsSheetOpen(true);
  };

  const handleDelete = () => {
    if (!pendingDelete) return;
    deletePlayer(pendingDelete.id, {
      onSuccess: () => {
        if (selected?.id === pendingDelete.id) {
          setIsSheetOpen(false);
          setSelected(null);
        }
        setPendingDelete(null);
      },
    });
  };

  const headers = ["Player", "Position", "Nationality", "Level", "Registered", "Actions"];
  const headerKeyMap = {
    Player: "player_cell",
    Position: "primary_position",
    Nationality: "nationality",
    Level: "current_level",
    Registered: "registered_cell",
    Actions: "actions_cell",
  };

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return players.filter(p =>
      `${p.first_name} ${p.last_name}`.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      p.nationality.toLowerCase().includes(q) ||
      p.primary_position.toLowerCase().includes(q),
    );
  }, [players, searchQuery]);

  const tableData = filtered.map(player => ({
    ...player,
    player_cell: (
      <div className="flex flex-col">
        <span className="font-medium text-dash-text text-sm">
          {player.first_name} {player.last_name}
        </span>
        <span className="text-xs text-dash-text-dim">{player.email}</span>
      </div>
    ),
    registered_cell: (
      <span className="text-dash-text-muted text-sm">
        {format(new Date(player.created_at), "MMM d, yyyy")}
      </span>
    ),
    actions_cell: (
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleViewDetails(player)}
          className="size-8 text-dash-text-dim hover:text-dash-text hover:bg-dash-surface"
          title="View details"
        >
          <Eye className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => handleDownload(player)}
          disabled={downloadingId === player.id}
          className="size-8 text-dash-text-dim hover:text-dash-gold hover:bg-dash-gold/10 disabled:opacity-60"
          title="Download profile"
        >
          {downloadingId === player.id ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Download className="size-4" />
          )}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setPendingDelete(player)}
          className="size-8 text-dash-text-dim hover:text-dash-red hover:bg-dash-red/10"
          title="Delete"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <Card className="pt-[25px] border pb-[18px] shadow-none rounded-[2px] px-[16px] md:px-[40px]">
      <ReusableTab label="Players" textClassName=" mt-[15px] mb-[16px]" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-dash-text-dim" />
          <Input
            placeholder="Search players..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-10 bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus-visible:ring-dash-gold/50"
          />
        </div>
      </div>

      <CardContent className="p-0 mt-[12px]">
        <FetchLoadingAndEmptyState
          isLoading={isLoading}
          contentClassName="block"
          numberOfSkeleton={1}
          data={filtered.length}
          emptyState={<CustomTableEmptyState headers={headers} />}
          skeleton={<CustomTableSkeleton headers={headers} rows={4} />}
        >
          <CustomTable
            headers={headers}
            headerKeyMap={headerKeyMap}
            data={tableData}
            className={isLoading ? "opacity-50 pointer-events-none" : ""}
          />
        </FetchLoadingAndEmptyState>
      </CardContent>

      {/* Detail sheet */}
      <BaseListSheet
        isOpen={isSheetOpen}
        onClose={() => { setIsSheetOpen(false); setSelected(null); }}
        sheetClassName="sm:max-w-3xl"
        headerLines={[
          "Player Profile",
          selected ? `${selected.first_name} ${selected.last_name}` : "",
        ]}
      >
        {selected && <PlayerSheetTabs player={selected} />}
      </BaseListSheet>

      {/* Delete confirmation */}
      <AlertDialog
        open={!!pendingDelete}
        onOpenChange={open => !open && setPendingDelete(null)}
      >
        <AlertDialogContent className="bg-dash-surface border-dash-border">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-dash-text">Delete player?</AlertDialogTitle>
            <AlertDialogDescription className="text-dash-text-dim">
              This will permanently remove{" "}
              <span className="font-medium text-dash-text">
                {pendingDelete?.first_name} {pendingDelete?.last_name}
              </span>{" "}
              from the system. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-dash-bg border-dash-border text-dash-text">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              disabled={isDeleting}
              className="bg-dash-red text-white hover:bg-dash-red/90 disabled:opacity-50"
            >
              {isDeleting ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
