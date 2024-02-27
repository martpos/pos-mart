"use client";

import Link from "next/link";
import { Metadata } from "next";
import { FormLogin } from "./form";
import { HeaderAuth } from "@/components/header-auth";
import { useTheme } from "next-themes";
import { Card } from "@/components/ui/card";

export default function LoginAuth() {
  const { theme } = useTheme();
  return (
    <div className={`body-${theme}-gradient`}>
      <div
        className={`h-[100dvh] flex-col items-center justify-center body-${theme}`}
      >
        <HeaderAuth urlLink="/auth/register" buttonText="Create an Account" />
        <div className="h-full w-full flex items-center justify-center px-10">
          <div className="w-full md:w-[400px]">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
                Welcome Back
              </h1>
              <p className="text-sm text-muted-foreground">
                Log in with your email and password
              </p>
            </div>
            <FormLogin className="pt-3" />
            <p className="text-center pt-5 text-sm text-muted-foreground whitespace-nowrap">
              First time here?{" "}
              <Link
                href="/auth/register"
                className="text-blue-500 hover:underline underline-offset-4"
              >
                Create account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
