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
          className={`h-[100dvh] flex-col items-center justify-center md:grid lg:px-0 body-${theme}`}
        >
          <HeaderAuth urlLink="/auth/login" buttonText="Login" />
          <div className="h-full pt-10 flex items-center justify-between">
            <div className="flex w-full border-0 flex-col justify-center p-10 rounded-3xl gap-3">
              <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-4xl font-bold tracking-tighter">
                  Creat Your Account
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
