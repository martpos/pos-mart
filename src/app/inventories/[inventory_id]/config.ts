import { Preferences, Keawork } from "@/components/ActionPanel";

export const PreferencesPanel = (Pathname: string): Preferences => {
  return {
    buttonPrimary: {
      icon: "Settings",
      render: true,
      route: Pathname,
    },
    buttonBack: {
      render: true,
      text: "My Inventories",
      route: "/inventories",
    },
    viewKeaworks: true,
  };
};

export const keaworksPanel = (
  page?: number | string,
  items?: number | string,
  folders?: number | string,
  products?: number | string
): Keawork[] => {
  return [
    { text: "Inventory", variant: "default" },
    { text: `Page ${page ?? "..."}` },
    { text: `Items this page ${items ?? "..."}` },
    { text: `Folders ${folders ?? "..."}` },
    { text: `Total Products ${products ?? "..."}` },
  ];
};
