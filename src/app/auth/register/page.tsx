"use client";

import Link from "next/link";
import { Metadata } from "next";
import { FormRegister } from "./form";
import { HeaderAuth } from "@/components/header-auth";
import { useTheme } from "next-themes";
import { Card } from "@/components/ui/card";

export default function RegisterAuth() {
  const { theme } = useTheme();
  return (
    <>
      <div className={`body-${theme}-gradient`}>
        <div
          className={`h-[100dvh] flex-col items-center justify-center body-${theme}`}
        >
          <HeaderAuth urlLink="/auth/login" buttonText="Login" />
          <div className="h-full pt-10 flex items-center justify-center px-10">
            <div className="w-full md:w-[550px]">
              <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
                  Create Account
                </h1>
                <p className="text-sm text-muted-foreground">
                  Enter your email below to create your account
                </p>
              </div>
              <FormRegister />
              <p className="px-8 text-center text-sm text-muted-foreground">
                By clicking continue, you agree to our{" "}
                <Link
                  href="/"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
