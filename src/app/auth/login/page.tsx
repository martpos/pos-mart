"use client";

import Link from "next/link";
import { Metadata } from "next";
import { FormLogin } from "./form";
import { HeaderAuth } from "@/components/header-auth";
import { useTheme } from "next-themes";
import { useLanguage } from "@/hooks";

export default function LoginAuth() {
  const { theme } = useTheme();
  const { tl } = useLanguage();
  const al = tl({ path: "page.auth.login" });
  const { t } = tl({ path: "header.navbar_top.btn_auth" });

  return (
    <div className={`body-${theme}-gradient`}>
      <div
        className={`h-[100dvh] flex-col items-center justify-center body-${theme}`}
      >
        <HeaderAuth urlLink="/auth/register" buttonText={t("create")} />
        <div className="h-full w-full flex items-center justify-center px-10">
          <div className="w-full md:w-[400px]">
            <div className="flex flex-col space-y-2 text-center">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
                {al.t("title")}
              </h1>
              <p className="text-sm text-muted-foreground">
                {al.t("description")}
              </p>
            </div>
            <FormLogin className="pt-3" />
            <p className="text-center pt-5 text-sm text-muted-foreground whitespace-nowrap">
              {al.t("footer.1")}
              <Link
                href="/auth/register"
                className="text-blue-500 hover:underline underline-offset-4"
              >
                {al.t("footer.2")}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
