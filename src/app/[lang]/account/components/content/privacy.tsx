"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components";
import { useAccount } from "@/contexts";

export function Privacy() {
  const { account } = useAccount();

  const PrivacyData = [
    {
      label: "Status",
      status: [
        { value: "private", label: "Private" },
        { value: "public", label: "Public" },
      ],
    },
  ];

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Privacy</CardTitle>
        <CardDescription>
          If your account is private, other people will not be able to see your
          profile or any of your data.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex max-sm:flex-col items-center justify-between w-full gap-3">
          <div className="flex flex-col w-full gap-1">
            <Label>Genders</Label>
            <div className="flex gap-3 max-sm:flex-col sm:items-center">
              <Select value={account?.private ? "private" : "public"}>
                <SelectTrigger className="w-full focus:outline-none">
                  <SelectValue placeholder="Select an country" />
                </SelectTrigger>
                <SelectContent>
                  {PrivacyData.map(({ label, status }) => (
                    <SelectGroup key={label}>
                      <SelectLabel>{label}</SelectLabel>
                      {status.map(({ value, label }) => (
                        <SelectItem disabled key={value} value={value}>
                          {label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
