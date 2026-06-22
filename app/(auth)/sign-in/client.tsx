"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, useController } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Eye, EyeOff, LogIn, Mail, Lock } from "lucide-react";
import { toast } from "sonner";

import { signInSchema, type SignInFormValues } from "@/schema/auth";
import { Routes } from "@/routes";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { AuthService } from "@/services/auth";
import { useStore } from "@/store/user-store";

export function SignInClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const { saveUserToken, syncAdminUser, saveUserAuthDetails } = useStore();

  const form = useForm<SignInFormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(signInSchema as any),
    defaultValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = form;

  const { field: rememberField } = useController({
    name: "remember",
    control,
  });

  const loginMutation = useMutation({
    mutationFn: (payload: SignInFormValues) =>
      AuthService.adminLogin({
        email: payload.email,
        password: payload.password,
      }),
    onSuccess: (response, variables) => {
      const { admin, token } = response.data;
      saveUserToken(token);
      saveUserAuthDetails({
        email: variables.email,
        password: variables.password,
      });
      syncAdminUser(admin);

      toast.success(response.message || "Login successful");
      const nextPath = searchParams.get("next");
      router.push(nextPath || Routes.dashboard);
    },
    onError: (error) => {
      const message =
        error instanceof Error ? error.message : "Login failed. Please try again.";
      toast.error(message);
    },
  });

  function onSubmit(data: SignInFormValues) {
    loginMutation.mutate(data);
  }

  return (
    <div className="w-full space-y-8">
      {/* Heading */}
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Sign in
        </h1>
        <p className="text-sm text-muted-foreground">
          Welcome back! Please enter your details.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <FieldGroup className="gap-5">
          {/* Email */}
          <Field data-invalid={!!errors.email || undefined}>
            <FieldLabel
              htmlFor="sign-in-email"
              className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
            >
              Email address
            </FieldLabel>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="sign-in-email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                className="pl-12 text-white placeholder:text-muted-foreground"
                {...register("email")}
              />
            </div>
            {errors.email && <FieldError>{errors.email.message}</FieldError>}
          </Field>

          {/* Password */}
          <Field data-invalid={!!errors.password || undefined}>
            <div className="flex items-center justify-between gap-2">
              <FieldLabel
                htmlFor="sign-in-password"
                className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
              >
                Password
              </FieldLabel>
              <Link
                href="#"
                className="text-xs font-medium text-dash-gold hover:text-dash-gold/90 transition-colors"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="sign-in-password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                className="pl-12 pr-12 text-white placeholder:text-muted-foreground"
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <FieldError>{errors.password.message}</FieldError>
            )}
          </Field>

          {/* Remember me */}
          <Field orientation="horizontal" className="items-center gap-3">
            <Checkbox
              id="sign-in-remember"
              checked={rememberField.value}
              onCheckedChange={(checked) =>
                rememberField.onChange(checked === true)
              }
              className="data-[state=checked]:bg-dash-gold data-[state=checked]:border-dash-gold"
            />
            <FieldLabel
              htmlFor="sign-in-remember"
              className="text-xs font-normal text-muted-foreground cursor-pointer"
            >
              Remember for 14 days
            </FieldLabel>
          </Field>

          {/* Submit */}
          <Button
            type="submit"
            disabled={loginMutation.isPending}
            className="h-11 w-full rounded-lg bg-dash-gold text-dash-bg hover:bg-dash-gold/90 font-semibold text-sm"
          >
            <LogIn className="size-4" />
            {loginMutation.isPending ? "Signing in..." : "Continue"}
          </Button>
        </FieldGroup>
      </form>

      {/* Sign up link */}
      <p className="text-center text-xs text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href={Routes.signUp}
          className="font-medium text-dash-gold hover:text-dash-gold/90 transition-colors"
        >
          Sign up
        </Link>
      </p>
    </div>
  );
}
