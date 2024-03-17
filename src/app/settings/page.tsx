/* eslint-disable @next/next/no-img-element */
"use client";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { LayoutPage } from "@/components/LayoutPage";
import { Label } from "@/components/ui/label";
import { google } from "@/lib/svg";
import { useSession } from "next-auth/react";
import { Header, Navigation, Section } from "@/Patterns";

export default function Settings() {
  const { data }: any = useSession();

  return (
    <LayoutPage>
      <div className="pt-3">
        <Header title="Settings Account" />
        <Navigation buttons={[{ text: "Auth", href: "/settings" }]} />
        <Section
          title="Authenticated"
          description="You have started section to mart with the following information"
        >
          <form className="flex flex-col gap-5">
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">
                Email <span className="text-neutral-500">(private)</span>
              </Label>
              <Input
                value={data?.user?.email}
                placeholder="Type your full name"
              />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label>
                Password <span className="text-neutral-500">(hidden)</span>
              </Label>
              <Input value={"************"} />
            </div>
            <div className="flex flex-col space-y-1.5">
              <Label htmlFor="name">Authenticated with</Label>
              <div className="flex h-10 items-center w-full rounded-md border border-input bg-background py-2 text-sm">
                <span className="h-[40px] cursor-pointer w-[45px] flex items-center justify-center">
                  {data?.user === undefined ? (
                    ""
                  ) : data?.user?.account ? (
                    <Image
                      src={"/favicon-mart.png"}
                      alt="@mart"
                      width={24}
                      height={24}
                      priority
                      quality={100}
                    />
                  ) : (
                    google
                  )}
                </span>
                <input
                  className="w-full capitalize text-sm bg-transparent focus:outline-none"
                  value={
                    data?.user === undefined
                      ? ""
                      : data?.user?.account ?? "google"
                  }
                  type="text"
                />
              </div>
            </div>
          </form>
        </Section>
      </div>
    </LayoutPage>
  );
}
