import { Preferences, Keawork } from "@/components/ActionPanel";

export const PreferencesPanel = (
  buttonPrimaryRoute: string,
  buttonBackRoute: string
): Preferences => {
  return {
    buttonPrimary: {
      icon: "Settings",
      render: true,
      route: buttonPrimaryRoute,
    },
    buttonBack: {
      render: true,
      text: "My Folders",
      route: buttonBackRoute,
    },
    viewKeaworks: true,
  };
};

export const keaworksPanel = (
  Page?: number | string,
  Items?: number | string,
  Total?: number | string
): Keawork[] => {
  return [
    { text: "Folder", variant: "default" },
    { text: `Page ${Page ?? "..."}` },
    { text: `Items this page ${Items ?? "..."}` },
    { text: `Total Products ${Total ?? "..."}` },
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
