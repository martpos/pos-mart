import {
  FullName,
  Country,
  Username,
  ImageAccount,
  Gender,
  Email,
  Privacy,
} from "./cards";

export function CardAccount() {
  return (
    <section className="px-0 py-0 w-full flex flex-col gap-5">
      <ImageAccount />
      <FullName />
      <Email />
      <Gender />
      <Username />
      <Country />
      <Privacy />
    </section>
  );
}
