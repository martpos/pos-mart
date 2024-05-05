import { H3 } from "@/components";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";

export function AssignmentsPrivacy() {
  return (
    <section className="flex flex-col gap-5 w-full">
      <H3 className="w-full border-b">Assignments & Privacy</H3>
      <div className="items-top flex space-x-2">
        <Checkbox disabled checked id="inventory" />
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="inventory"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Inventory Private
          </label>
          <p className="text-sm text-muted-foreground">
            The privacy of your data is very important, which is why all the
            content of this inventory is private, for now this option cannot be
            changed.
          </p>
        </div>
      </div>
      <div className="items-top flex space-x-2">
        <Checkbox disabled checked id="assignments" />
        <div className="grid gap-1.5 leading-none">
          <label
            htmlFor="assignments"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Accept assignments
          </label>
          <p className="text-sm text-muted-foreground">
            The assignments will help you have better control over your{" "}
            <Link
              href=""
              className="text-blue-500 underline underline-offset-4"
            >
              cash registers
            </Link>{" "}
            , over what products you can and cannot sell.
          </p>
        </div>
      </div>
    </section>
  );
}
