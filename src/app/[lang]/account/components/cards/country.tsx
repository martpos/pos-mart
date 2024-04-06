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
import { useAccount, useDictionary } from "@/contexts";

export function Country() {
  const { account, editAccount } = useAccount();
  const { dict } = useDictionary();

  const { title, description, select } = dict.page.account.cards.country;

  const countriesData = [
    {
      region: select.regions.south_america,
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
      region: select.regions.central_america,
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
      region: select.regions.north_america,
      countries: [
        { value: "ca", label: "Canada" },
        { value: "mx", label: "Mexico" },
        { value: "us", label: "United States" },
      ],
    },
    {
      region: select.regions.caribbean,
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
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex max-sm:flex-col items-center justify-between w-full gap-3">
          <div className="flex flex-col w-full gap-1">
            <Label>{select.label}</Label>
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
