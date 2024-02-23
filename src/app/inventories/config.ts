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

export const keaworksPanel = (
  t: any,
  keaworks: [
    string | number | undefined,
    string | number | undefined,
    string | number | undefined,
    string | number | undefined
  ]
): Keawork[] => {
  const basePath = "page.inventories.action_panel";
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
