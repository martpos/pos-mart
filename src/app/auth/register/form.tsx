"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useAuth, useLanguage } from "@/hooks";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { google } from "@/lib/svg";
import { toast } from "sonner";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function FormRegister({ className, ...props }: UserAuthFormProps) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm();
  const { signUpCredentials } = useAuth();
  const { push } = useRouter();
  const { tl } = useLanguage();
  const ar = tl({ path: "page.auth.register" });
  const [viewPassword, setViewPassword] = useState(false);

  const handleSignUp = async (data: any) => {
    setLoading(true);
    const resonseSignUp = await signUpCredentials(data);

    if (resonseSignUp.status === 409) {
      setLoading(false);
      toast.error(resonseSignUp.message, {
        cancel: {
          label: "Close",
        },
      });
      return;
    }

    if (resonseSignUp.status === 204) {
      toast.success(resonseSignUp.message, {
        cancel: {
          label: "Close",
        },
      });
    }
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    if (res?.error) {
      setLoading(false);
      toast.error(res.error, {
        cancel: {
          label: "Close",
        },
      });
      return;
    }
    if (res?.ok) return push("/");
  };

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <form onSubmit={handleSubmit(handleSignUp)}>
        <div className="grid gap-2">
          <div className="grid gap-4">
            <div className="flex gap-3 w-full">
              <div className="w-full">
                <Label>Name</Label>
                <Input
                  className="w-full"
                  placeholder="Jefferson Lopez"
                  type="text"
                  {...register("name", {
                    required: true,
                  })}
                />
              </div>
              <div className="w-full">
                <Label>{ar.t("inputs.account")}</Label>
                <Input className="w-full" type="text" value={"mart"} disabled />
              </div>
            </div>
            <div>
              <Label htmlFor="email">{ar.t("inputs.email")}</Label>
              <Input
                placeholder="name@example.com"
                type="email"
                {...register("email")}
              />
            </div>
            <div>
              <Label htmlFor="email">{ar.t("inputs.password")}</Label>
              <div className="flex h-10 items-center w-full rounded-md border border-input bg-background text-sm">
                <input
                  className="w-full h-full text-sm bg-transparent focus:outline-none pl-3"
                  placeholder="**********"
                  type={viewPassword ? "text" : "password"}
                  {...register("password")}
                />
                <span
                  onClick={() => {
                    setViewPassword(!viewPassword);
                  }}
                  className="h-[40px] cursor-pointer w-[50px] flex items-center justify-center"
                >
                  {viewPassword ? (
                    <Eye strokeWidth={1} size={20} />
                  ) : (
                    <EyeOff strokeWidth={1} size={20} />
                  )}
                </span>
              </div>
            </div>
          </div>
          <br />
          <Button disabled={loading} size="lg" variant="default" type="submit">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {loading ? ar.t("inputs.btn.loading") : ar.t("inputs.btn.base")}
          </Button>
        </div>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="px-2 text-muted-foreground">Or register with</span>
        </div>
      </div>
      <div className="flex gap-3 w-full justify-center">
        <Button
          size="lg"
          onClick={async () => {
            await signIn("google", {
              redirect: false,
              callbackUrl: "https://mart-pos.vercel.app/",
            });
          }}
          className="gap-2 w-full"
          variant="outline"
          type="button"
        >
          {google}
          Continue With Google
        </Button>
      </div>
    </div>
  );
}
