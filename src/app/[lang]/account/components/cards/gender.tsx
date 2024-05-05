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

export function Gender() {
  const { account, editAccount } = useAccount();
  const { dict } = useDictionary();
  const { title, description, select } = dict.page.account.cards.gender;

  const GenreData = [
    {
      label: select.label,
      genres: [
        { value: "male", label: select.genders.male.label },
        { value: "female", label: select.genders.female.label },
        { value: "none", label: select.genders.none.label },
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
