import Image from "next/image";
import { LoginForm } from "./login-form";

export const metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="on-ink grid min-h-dvh place-items-center px-5 py-16">
      <div className="grid w-full max-w-sm gap-8">
        <div className="grid justify-items-center gap-3 text-center">
          <Image src="/brand/logo-stacked-white.png" alt="Gloveda Revive" width={262} height={168} className="h-20 w-auto" priority />
          <p className="text-sm text-teal">Admin sign-in</p>
        </div>
        <div className="bg-paper p-7">
          <h1 className="mb-6 text-3xl text-ink">Sign in</h1>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
