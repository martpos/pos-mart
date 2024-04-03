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
import { useState } from "react";

export function Country() {
  const { account, editAccount } = useAccount();

  const countriesData = [
    {
      region: "South America",
      countries: [
        { value: "ar", label: "Argentina" },
        { value: "bo", label: "Bolivia" },
        { value: "br", label: "Brazil" },
        { value: "cl", label: "Chile" },
        { value: "co", label: "Colombia" },
        { value: "ec", label: "Ecuador" },
        { value: "fk", label: "Falkland Islands" },
        { value: "gy", label: "Guyana" },
        { value: "py", label: "Paraguay" },
        { value: "pe", label: "Peru" },
        { value: "sr", label: "Suriname" },
        { value: "uy", label: "Uruguay" },
        { value: "ve", label: "Venezuela" },
      ],
    },
    {
      region: "Central America",
      countries: [
        { value: "bz", label: "Belize" },
        { value: "cr", label: "Costa Rica" },
        { value: "sv", label: "El Salvador" },
        { value: "gt", label: "Guatemala" },
        { value: "hn", label: "Honduras" },
        { value: "ni", label: "Nicaragua" },
        { value: "pa", label: "Panama" },
      ],
    },
    {
      region: "North America",
      countries: [
        { value: "ca", label: "Canada" },
        { value: "mx", label: "Mexico" },
        { value: "us", label: "United States" },
      ],
    },
    {
      region: "Caribbean",
      countries: [
        { value: "cu", label: "Cuba" },
        { value: "do", label: "Dominican Republic" },
        { value: "ht", label: "Haiti" },
        { value: "jm", label: "Jamaica" },
        { value: "pr", label: "Puerto Rico" },
      ],
    },
  ];

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Where I am?</CardTitle>
        <CardDescription>
          This section will help us improve your mart experience.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex max-sm:flex-col items-center justify-between w-full gap-3">
          <div className="flex flex-col w-full gap-1">
            <Label>Country</Label>
            <div className="flex gap-3 max-sm:flex-col sm:items-center">
              <Select
                onValueChange={(e) => {
                  editAccount({ country: e });
                }}
                value={account?.country}
              >
                <SelectTrigger className="w-full focus:outline-none">
                  <SelectValue placeholder="Select an country" />
                </SelectTrigger>
                <SelectContent>
                  {countriesData.map(({ region, countries }) => (
                    <SelectGroup key={region}>
                      <SelectLabel>{region}</SelectLabel>
                      {countries.map(({ value, label }) => (
                        <SelectItem key={value} value={value}>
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
