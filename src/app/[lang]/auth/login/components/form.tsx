"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { useParams, useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { google } from "@/lib/svg";
import { toast } from "sonner";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function FormLogin({ className, ...props }: UserAuthFormProps) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm();
  const { push } = useRouter();
  const { lang } = useParams();
  const [viewPassword, setViewPassword] = useState(false);

  const handleSignIn = async (data: any) => {
    setLoading(true);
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
          onClick: () => null,
        },
      });
    }
    if (res?.ok) {
      toast.success("Welcome to mart", {
        cancel: {
          label: "Close",
          onClick: () => null,
        },
      });
    }

    if (res?.ok) return push(`/${lang}`);
  };

  return (
    <div className={cn("grid gap-6", className)} {...props}>
      <form onSubmit={handleSubmit(handleSignIn)}>
        <div className="grid gap-2">
          <div className="grid gap-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                placeholder="name@example.com"
                type="email"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect="off"
                {...register("email")}
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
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
            {loading ? "Loading" : "Log in"}
          </Button>
        </div>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="px-2 text-muted-foreground">OR CONTINUE WITH</span>
        </div>
      </div>
      <div className="flex gap-3 w-full justify-center">
        <Button
          size="lg"
          onClick={async () => {
            await signIn("google", {
              redirect: false,
              callbackUrl: `http://localhost:3000/${lang}`,
            });
          }}
          className="gap-2 w-full"
          variant="outline"
          type="button"
        >
          {google}
          Start with Google
        </Button>
      </div>
    </div>
  );
}
