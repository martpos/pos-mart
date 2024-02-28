export * from "./inventory";
export * from "./inputs";

import { ReactNode } from "react";

export interface TypeParmams {
  inventory_id?: string;
  folder_id?: string;
}

export interface children {
  children?: ReactNode;
}

export interface dataAuth {
  gmail: string;
  password: string;
}

export interface DataCredsProfile {
  id: string;
  email: string;
  fullname: string;
  createdAt: string;
  country: string;
  picture: {
    url: string;
    status: boolean;
  };
}

export interface Inventory {
  name: string;
  description?: string;
}
