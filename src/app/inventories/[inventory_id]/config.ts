import { Preferences, Keawork } from "@/components/ActionPanel";

export const PreferencesPanel = (
  Pathname: string,
  text_button_back: string
): Preferences => {
  return {
    buttonPrimary: {
      icon: "Settings",
      render: true,
      route: Pathname,
    },
    buttonBack: {
      render: true,
      text: text_button_back,
      route: "/inventories",
    },
    viewKeaworks: true,
  };
};

export const keaworksPanel = (
  t: any,
  keaworks: [
    string | number | undefined,
    string | number | undefined,
    string | number | undefined,
    string | number | undefined
  ]
): Keawork[] => {
  const basePath = "page.inventories.inventory_id.action_panel";
  return [
    {
      text: `${t(basePath + ".keaworks.1")}`,
      variant: "default",
    },
    { text: `${t(basePath + ".keaworks.2")}${keaworks[0] ?? "..."}` },
    { text: `${t(basePath + ".keaworks.3")}${keaworks[1] ?? "..."}` },
    { text: `${t(basePath + ".keaworks.4")}${keaworks[2] ?? "..."}` },
    { text: `${t(basePath + ".keaworks.5")}${keaworks[3] ?? "..."}` },
  ];
};
