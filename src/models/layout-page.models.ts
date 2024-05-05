import * as Icon from "lucide-react";
import { Dictionary } from ".";

export interface links {
  path?: string;
  text?: string;
  icon?: keyof typeof Icon;
}

export function Links(dict: Dictionary) {
  const { layout_page } = dict;
  const buttonsSection1: links[] = [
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
      text: layout_page.business,
      icon: "Building2",
      path: "#",
    },
  ];
  const buttonsSection2: links[] = [
    {
      text: "Subscription",
      icon: "CreditCard",
      path: "#",
    },
    {
      text: "Pricing",
      icon: "CircleDollarSign",
      path: "#",
    },
    {
      text: "Settings",
      icon: "Settings",
      path: "#",
    },
  ];
  return { buttonsSection1, buttonsSection2 };
}
