import { Dictionary } from "@/utilities/dictionaries";
import { Link, SheetClose } from "..";
import { Links } from "@/models/layout-page.models";

export function NavigationButtons({ dict }: { dict: Dictionary }) {
  const buttons = Links(dict);

  return buttons.map(({ text, path, icon }) => {
    return (
      <Link key={text} icon={icon} path={path}>
        {text}
      </Link>
    );
  });
}

export function NavigationButtonsSheet({ dict }: { dict: Dictionary }) {
  const buttons = Links(dict);

  return buttons.map(({ text, path, icon }) => {
    return (
      <SheetClose key={text}>
        <Link icon={icon} path={path}>
          {text}
        </Link>
      </SheetClose>
    );
  });
}
