"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit2, Eye, Plus, Save, Search, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CustomTable from "@/components/shared/CustomTable";
import CustomDialog from "@/components/shared/CustomDialog";
import { BaseListSheet } from "@/components/shared/BaseListSheet";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { useListTeamMembers, useTeamMutations, useViewTeamMember } from "@/hooks/use-teams";
import {
  createTeamMemberSchema,
  updateTeamMemberSchema,
  type CreateTeamMemberFormValues,
  type UpdateTeamMemberFormValues,
} from "@/schema/teams";
import type { TeamMember } from "@/services/teams";

type FormMode = "create" | "edit";

export function TeamsTab() {
  const { data: members = [], isLoading } = useListTeamMembers();
  const { addMember, updateMember, deleteMember } = useTeamMutations();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [mode, setMode] = useState<FormMode>("create");
  const [viewMemberId, setViewMemberId] = useState<number | null>(null);

  const { data: viewedMember } = useViewTeamMember(viewMemberId);

  const createForm = useForm<CreateTeamMemberFormValues>({
    resolver: zodResolver(createTeamMemberSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "support",
      password: "",
      password_confirmation: "",
    },
  });

  const updateForm = useForm<UpdateTeamMemberFormValues>({
    resolver: zodResolver(updateTeamMemberSchema),
    defaultValues: {
      name: "",
      email: "",
      role: "",
      password: "",
      password_confirmation: "",
    },
  });

  const filteredMembers = useMemo(
    () =>
      members.filter(
        (member) =>
          member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.role.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    [members, searchQuery],
  );

  const headers = ["Name", "Email", "Role", "Created At", "Actions"];
  const headerKeyMap = {
    Name: "name_cell",
    Email: "email_cell",
    Role: "role_cell",
    "Created At": "created_cell",
    Actions: "actions_cell",
  };

  const tableData = filteredMembers.map((member) => ({
    ...member,
    name_cell: <span className="font-medium text-dash-text">{member.name}</span>,
    email_cell: <span className="text-dash-text-muted">{member.email}</span>,
    role_cell: (
      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border bg-dash-surface text-dash-text-muted border-dash-border">
        {member.role}
      </span>
    ),
    created_cell: (
      <span className="text-dash-text-muted text-xs">
        {new Date(member.created_at).toLocaleString()}
      </span>
    ),
    actions_cell: (
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setViewMemberId(member.id);
            setIsViewOpen(true);
          }}
          className="size-8 text-dash-text-dim hover:text-dash-text hover:bg-dash-surface"
        >
          <Eye className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setSelectedMember(member);
            setMode("edit");
            setIsFormOpen(true);
            updateForm.reset({
              name: member.name,
              email: member.email,
              role: member.role,
              password: "",
              password_confirmation: "",
            });
          }}
          className="size-8 text-dash-text-dim hover:text-dash-text hover:bg-dash-surface"
        >
          <Edit2 className="size-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setSelectedMember(member);
            setIsDeleteOpen(true);
          }}
          className="size-8 text-dash-text-dim hover:text-dash-red hover:bg-dash-red/5"
        >
          <Trash2 className="size-4" />
        </Button>
      </div>
    ),
  }));

  return (
    <Card className="border shadow-none rounded-[2px] px-[16px] md:px-[24px] py-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-dash-text-dim" />
          <Input
            placeholder="Search team members..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-dash-surface border-dash-border text-dash-text placeholder:text-dash-text-dim focus-visible:ring-dash-gold/50"
          />
        </div>
        <Button
          variant="custom_outline"
          onClick={() => {
            setMode("create");
            setSelectedMember(null);
            createForm.reset();
            setIsFormOpen(true);
          }}
        >
          <Plus className="size-4" />
          Add Member
        </Button>
      </div>

      <CardContent className="p-0">
        {isLoading ? (
          <div className="text-sm text-dash-text-muted py-10 text-center">Loading team members...</div>
        ) : (
          <CustomTable headers={headers} headerKeyMap={headerKeyMap} data={tableData} />
        )}
      </CardContent>

      <BaseListSheet
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        headerLines={["Teams", mode === "create" ? "Add Member" : `Edit: ${selectedMember?.name ?? ""}`]}
        footerAction={
          <Button
            type="submit"
            form={mode === "create" ? "team-create-form" : "team-edit-form"}
            className="w-full h-11 bg-dash-gold text-dash-bg hover:bg-dash-gold/90 font-bold uppercase tracking-wider gap-2 shadow-lg"
            disabled={addMember.isPending || updateMember.isPending}
          >
            <Save className="size-4" />
            {mode === "create"
              ? addMember.isPending
                ? "Creating..."
                : "Create Member"
              : updateMember.isPending
                ? "Saving..."
                : "Save Changes"}
          </Button>
        }
      >
        {mode === "create" ? (
          <form
            id="team-create-form"
            onSubmit={createForm.handleSubmit((values) => {
              addMember.mutate(values, { onSuccess: () => setIsFormOpen(false) });
            })}
            className="px-8 py-6"
          >
            <FieldGroup className="space-y-5">
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input {...createForm.register("name")} />
                {createForm.formState.errors.name && (
                  <FieldError>{createForm.formState.errors.name.message}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input type="email" {...createForm.register("email")} />
                {createForm.formState.errors.email && (
                  <FieldError>{createForm.formState.errors.email.message}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel>Role</FieldLabel>
                <Input {...createForm.register("role")} />
                {createForm.formState.errors.role && (
                  <FieldError>{createForm.formState.errors.role.message}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel>Password</FieldLabel>
                <Input type="password" {...createForm.register("password")} />
                {createForm.formState.errors.password && (
                  <FieldError>{createForm.formState.errors.password.message}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel>Confirm Password</FieldLabel>
                <Input type="password" {...createForm.register("password_confirmation")} />
                {createForm.formState.errors.password_confirmation && (
                  <FieldError>{createForm.formState.errors.password_confirmation.message}</FieldError>
                )}
              </Field>
            </FieldGroup>
          </form>
        ) : (
          <form
            id="team-edit-form"
            onSubmit={updateForm.handleSubmit((values) => {
              if (!selectedMember) return;
              updateMember.mutate(
                { id: selectedMember.id, payload: values },
                { onSuccess: () => setIsFormOpen(false) },
              );
            })}
            className="px-8 py-6"
          >
            <FieldGroup className="space-y-5">
              <Field>
                <FieldLabel>Name</FieldLabel>
                <Input {...updateForm.register("name")} />
                {updateForm.formState.errors.name && (
                  <FieldError>{updateForm.formState.errors.name.message}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel>Email</FieldLabel>
                <Input type="email" {...updateForm.register("email")} />
                {updateForm.formState.errors.email && (
                  <FieldError>{updateForm.formState.errors.email.message}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel>Role</FieldLabel>
                <Input {...updateForm.register("role")} />
                {updateForm.formState.errors.role && (
                  <FieldError>{updateForm.formState.errors.role.message}</FieldError>
                )}
              </Field>
              <Field>
                <FieldLabel>Password (optional)</FieldLabel>
                <Input type="password" {...updateForm.register("password")} />
              </Field>
              <Field>
                <FieldLabel>Confirm Password</FieldLabel>
                <Input type="password" {...updateForm.register("password_confirmation")} />
              </Field>
            </FieldGroup>
          </form>
        )}
      </BaseListSheet>

      <CustomDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        title="Delete Team Member"
        description={`Are you sure you want to delete "${selectedMember?.name}"? This action cannot be undone.`}
        triggerComponent={<></>}
      >
        <div className="flex justify-end gap-3 pt-4">
          <Button variant="outline" onClick={() => setIsDeleteOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              if (!selectedMember) return;
              deleteMember.mutate(selectedMember.id, {
                onSuccess: () => setIsDeleteOpen(false),
              });
            }}
            disabled={deleteMember.isPending}
          >
            {deleteMember.isPending ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </CustomDialog>

      <BaseListSheet
        isOpen={isViewOpen}
        onClose={() => {
          setIsViewOpen(false);
          setViewMemberId(null);
        }}
        headerLines={["Teams", "Member Details"]}
      >
        <div className="px-8 py-6 space-y-3 text-sm text-dash-text-muted">
          <p>
            <span className="text-dash-text font-medium">Name:</span>{" "}
            {viewedMember?.name || "-"}
          </p>
          <p>
            <span className="text-dash-text font-medium">Email:</span>{" "}
            {viewedMember?.email || "-"}
          </p>
          <p>
            <span className="text-dash-text font-medium">Role:</span>{" "}
            {viewedMember?.role || "-"}
          </p>
          <p>
            <span className="text-dash-text font-medium">Created:</span>{" "}
            {viewedMember?.created_at || "-"}
          </p>
          <p>
            <span className="text-dash-text font-medium">Updated:</span>{" "}
            {viewedMember?.updated_at || "-"}
          </p>
        </div>
      </BaseListSheet>
    </Card>
  );
}
