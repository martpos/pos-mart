import * as Icon from "lucide-react";
import { Dictionary } from ".";

export interface links {
  path?: string;
  text?: string;
  icon?: keyof typeof Icon;
}

export function Links(dict: Dictionary) {
  const { layout_page } = dict;
  const buttons: links[] = [
    {
      text: layout_page.check_in,
      icon: "Home",
      path: "",
    },
    {
      text: layout_page.dashboard,
      icon: "LayoutDashboard",
      path: "#",
    },
    {
      text: layout_page.cash_registers,
      icon: "Box",
      path: "#",
    },
    {
      text: layout_page.inventories,
      icon: "Package2",
      path: "/inventory",
    },
    {
      text: layout_page.customers,
      icon: "Users",
      path: "#",
    },
    {
      text: layout_page.employees,
      icon: "SquareUser",
      path: "#",
    },
    {
      text: layout_page.account,
      icon: "User2",
      path: "/account",
    },
    {
      text: layout_page.settings,
      icon: "Settings",
      path: "#",
    },
  ];
  return buttons;
}
