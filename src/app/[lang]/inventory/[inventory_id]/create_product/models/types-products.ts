import * as Icons from "lucide-react";

export interface TypeProduct {
  name: string;
  description: string;
  examples: string[];
  icon: keyof typeof Icons;
  color: string;
  status: boolean;
  slug: string;
}
