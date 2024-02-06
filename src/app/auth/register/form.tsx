"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { useAuth } from "@/hooks";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { Loader2 } from "lucide-react";
import { ToastAction } from "@/components/ui/toast";
import { facebook, google } from "@/lib/svg";

interface UserAuthFormProps extends React.HTMLAttributes<HTMLDivElement> {}

export function FormRegister({ className, ...props }: UserAuthFormProps) {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit } = useForm();
  const { signUpCredentials } = useAuth();
  const { push } = useRouter();
  const { toast } = useToast();

  const handleSignUp = async (data: any) => {
    setLoading(true);
    const resonseSignUp = await signUpCredentials(data);

    if (resonseSignUp.status === 409) {
      setLoading(false);
      toast({
        title: `${resonseSignUp.message}`,
        action: <ToastAction altText="Goto schedule to undo">Undo</ToastAction>,
      });
      return;
    }

    if (resonseSignUp.status === 204) {
      toast({
        title: `${resonseSignUp.message}`,
        description: "Sing In your account",
        action: <ToastAction altText="Goto schedule to undo">Undo</ToastAction>,
      });
    }
    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });
    if (res?.error) {
      setLoading(false);
      toast({
        title: res?.error,
        action: <ToastAction altText="Goto schedule to undo">Undo</ToastAction>,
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
            <div>
              <Label htmlFor="fullname">Full Name</Label>
              <Input
                placeholder="your name completed"
                type="fullname"
                {...register("fullname")}
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                placeholder="name@example.com"
                type="email"
                {...register("email")}
              />
            </div>
            <div>
              <Label htmlFor="email">Password</Label>
              <Input
                placeholder="**********"
                type="password"
                {...register("password")}
              />
            </div>
          </div>
          <br />
          <Button disabled={loading} size="lg" variant="default" type="submit">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {loading ? "Creating account..." : "Create Account"}
          </Button>
        </div>
      </form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or register with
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
