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

export function Genre() {
  const { account, editAccount } = useAccount();

  const GenreData = [
    {
      label: "Genre",
      genres: [
        { value: "male", label: "Male" },
        { value: "female", label: "Female" },
        { value: "none", label: "None" },
      ],
    },
  ];

  return (
    <Card className="shadow-none">
      <CardHeader>
        <CardTitle>Gender</CardTitle>
        <CardDescription>
          Your gender may be used for personalization purposes on Mart services,
          including how we call you
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex max-sm:flex-col items-center justify-between w-full gap-3">
          <div className="flex flex-col w-full gap-1">
            <Label>Genders</Label>
            <div className="flex gap-3 max-sm:flex-col sm:items-center">
              <Select
                onValueChange={(e) => {
                  editAccount({ person: e });
                }}
                value={account?.person}
              >
                <SelectTrigger className="w-full focus:outline-none">
                  <SelectValue placeholder="Select an country" />
                </SelectTrigger>
                <SelectContent>
                  {GenreData.map(({ genres, label }) => (
                    <SelectGroup key={label}>
                      <SelectLabel>{label}</SelectLabel>
                      {genres.map(({ value, label }) => (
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
