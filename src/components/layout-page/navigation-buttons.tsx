import { Dictionary } from "@/models";
import { Link, Separator, SheetClose } from "..";
import { Links } from "@/models/layout-page.models";

export function NavigationButtons({ dict }: { dict: Dictionary }) {
  const { buttonsSection1, buttonsSection2 } = Links(dict);

  return (
    <>
      {buttonsSection1.map(({ text, path, icon }) => {
        return (
          <Link key={text} icon={icon} path={path}>
            {text}
          </Link>
        );
      })}
      <div className="py-3 px-2">
        <Separator />
      </div>
      {buttonsSection2.map(({ text, path, icon }) => {
        return (
          <Link key={text} icon={icon} path={path}>
            {text}
          </Link>
        );
      })}
    </>
  );
}

export function NavigationButtonsSheet({ dict }: { dict: Dictionary }) {
  const { buttonsSection1, buttonsSection2 } = Links(dict);

  return (
    <>
      {buttonsSection1.map(({ text, path, icon }) => {
        return (
          <SheetClose key={text}>
            <Link icon={icon} path={path}>
              {text}
            </Link>
          </SheetClose>
        );
      })}
      <div className="py-3 px-2">
        <Separator />
      </div>
      {buttonsSection2.map(({ text, path, icon }) => {
        return (
          <SheetClose key={text}>
            <Link icon={icon} path={path}>
              {text}
            </Link>
          </SheetClose>
        );
      })}
    </>
  );
}
