"use client";

import Link from "next/link";
import { Metadata } from "next";
import { FormRegister } from "./form";
import { HeaderAuth } from "@/components/header-auth";
import { useTheme } from "next-themes";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/hooks";

export default function RegisterAuth() {
  const { theme } = useTheme();
  const { tl } = useLanguage();
  const ar = tl({ path: "page.auth.register" });
  const { t } = tl({ path: "header.navbar_top.btn_auth" });

  return (
    <>
      <div className={`body-${theme}-gradient`}>
        <div
          className={`h-[100dvh] flex-col items-center justify-center body-${theme}`}
        >
          <HeaderAuth urlLink="/auth/login" buttonText={t("login")} />
          <div className="h-screen flex items-center justify-center px-10 pt-20">
            <div className="w-full md:w-[550px]">
              <div className="flex flex-col space-y-2 text-center">
                <h1 className="text-4xl md:text-5xl whitespace-nowrap font-extrabold tracking-tighter">
                  {ar.t("title")}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {ar.t("description")}
                </p>
              </div>
              <FormRegister className="pt-3" />
              <p className="px-8 mt-10 text-center text-sm text-muted-foreground">
                {ar.t("footer.1")}
                <Link
                  href="/"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  {ar.t("footer.2")}
                </Link>{" "}
                {ar.t("footer.3")}
                <Link
                  href="/"
                  className="underline underline-offset-4 hover:text-primary"
                >
                  {ar.t("footer.4")}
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
