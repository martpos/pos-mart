import { Keawork, Preferences } from "@/components/ActionPanel";

export const preferencesPanel: Preferences = {
  iconTitle: {
    render: true,
    icon: "SquareStack",
  },
  buttonBack: {
    render: true,
    text: "POS",
    route: "/",
  },
  viewKeaworks: true,
};

export const keaworksPanel = (Total?: number, Page?: number): Keawork[] => {
  return [
    { text: "Inventories", variant: "default" },
    { text: `Page ${Page ?? "..."}` },
    { text: `Inventories ${Total ?? "..."}` },
  ];
};
