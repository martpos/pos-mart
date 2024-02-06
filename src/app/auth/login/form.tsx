"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { ToastAction } from "@/components/ui/toast";
import { Loader2 } from "lucide-react";
import { facebook, google } from "@/lib/svg";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function FormLogin({ className, ...props }: UserAuthFormProps) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm();
  const { push } = useRouter();
  const { toast } = useToast();

  const handleSignIn = async (data: any) => {
    setLoading(true);
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    if (res?.error) {
      setLoading(false);
      toast({
        title: `${res?.error}`,
        action: <ToastAction altText="Goto schedule to undo">Undo</ToastAction>,
      });
    }
    if (res?.ok)
      toast({
        title: "Welcome to Mart",
        action: <ToastAction altText="Goto schedule to undo">Undo</ToastAction>,
      });
    if (res?.ok) return push("/");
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
              <Input
                placeholder="**********"
                type="password"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect="off"
                {...register("password")}
              />
            </div>
          </div>
          <br />
          <Button disabled={loading} size="lg" variant="default" type="submit">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {loading ? "Loading..." : "Login"}
          </Button>
        </div>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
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
          Google
        </Button>
        <Button
          size="lg"
          onClick={async () => {
            await signIn("facebook", {
              redirect: false,
              callbackUrl: "https://mart-pos.vercel.app/",
            });
          }}
          className="gap-2 w-full"
          variant="outline"
          type="button"
        >
          {facebook}
          Facebook
        </Button>
      </div>
    </div>
  );
}
