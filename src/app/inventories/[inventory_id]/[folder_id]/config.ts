import { Preferences, Keawork } from "@/components/ActionPanel";

export const PreferencesPanel = (
  buttonPrimaryRoute: string,
  buttonBackRoute: string,
  text_backRoute: string
): Preferences => {
  return {
    buttonPrimary: {
      icon: "Settings",
      render: true,
      route: buttonPrimaryRoute,
    },
    buttonBack: {
      render: true,
      text: text_backRoute,
      route: buttonBackRoute,
    },
    viewKeaworks: true,
  };
};

export const keaworksPanel = (
  Page?: number | string,
  Items?: number | string,
  Total?: number | string,
  kea: [string, string, string, string] = ["", "", "", ""]
): Keawork[] => {
  return [
    { text: kea[0] || "", variant: "default" },
    { text: `${kea[1]!} ${Page ?? "..."}` },
    { text: `${kea[2]!} ${Items ?? "..."}` },
    { text: `${kea[3]!} ${Total ?? "..."}` },
  ];
};

export const keaworksPanelNotFount = (): Keawork[] => {
  return [
    { text: "Error", variant: "destructive" },
    { text: "Folder", variant: "default" },
    { text: "Not Fount", variant: "default" },
    { text: "404", variant: "default" },
  ];
};
