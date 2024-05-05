import Link from "next/link";
import { FormLogin } from "./components";

export default function LoginAuth() {
  return (
    <div className="h-[100dvh] flex-col items-center justify-center">
      <div className="h-full w-full flex items-center justify-center px-10">
        <div className="w-full md:w-[400px]">
          <div className="flex flex-col space-y-2 text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter">
              Welcome Back
            </h1>
            <p className="text-sm text-muted-foreground">
              Log in with your email and password
            </p>
          </div>
          <FormLogin className="pt-3" />
          <p className="text-center pt-5 text-sm text-muted-foreground whitespace-nowrap">
            First time here?
            <Link
              href="/auth/register"
              className="text-blue-500 hover:underline underline-offset-4"
            >
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
