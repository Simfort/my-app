"use client";
import { signup } from "@/lib/actions/signup";
import { ERROR_STROKES } from "@/lib/utils";
import {
  ArrowRight,
  Loader,
  Lock,
  Mail,
  MessageCircleWarning,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";

export default function SignUpForm() {
  const [state, action, isPending] = useActionState(signup, {
    data: { username: "", password: "", email: "" },
  });
  const router = useRouter();
  useEffect(() => {
    if (state.success) router.push("/");
  }, [state.success]);
  return (
    <form action={action} className="w-full relative z-1 flex flex-col gap-5">
      <h1 className="text-4xl text-center">Sign Up</h1>
      <div className="w-full pr-5 flex items-center justify-center relative ">
        {" "}
        <button
          disabled={isPending}
          className="disabled:opacity-50  size-10 z-5 right-2 shadow-lg shadow-black/20 items-center justify-center flex absolute rounded-full bg-background">
          {isPending ? <Loader className="animate-spin" /> : <ArrowRight />}
        </button>
        <div className="flex w-full shadow-lg shadow-black/20 flex-col rounded-r-full items-center">
          {" "}
          <label
            htmlFor="username"
            className="w-full relative flex items-center">
            <input
              disabled={isPending}
              name="username"
              defaultValue={state.data.username}
              placeholder="Username"
              className={`${state.errorType === 0 ? "bg-red-600" : ""}  w-full gap-2  flex rounded-tr-full border-b placeholder:text-background/50 border-gray-400 bg-accent text-background outline-0 pl-15 py-5 items-center justify-center focus:bg-primary`}></input>{" "}
            <User className="absolute left-5 text-background/50" size={25} />
          </label>{" "}
          <label htmlFor="email" className="w-full relative flex items-center">
            <input
              disabled={isPending}
              name="email"
              defaultValue={state.data.email}
              placeholder="Email"
              className={`${state.errorType === 1 || state.errorType === 3 ? "bg-red-600" : ""} w-full gap-2 flex l border-b border-gray-400 bg-accent text-background outline-0 pl-15 py-5 items-center justify-center placeholder:text-background/50 focus:bg-primary`}></input>{" "}
            <Mail className="absolute left-5 text-background/50" size={25} />
          </label>{" "}
          <label
            htmlFor="password"
            className="w-full relative flex items-center">
            <input
              disabled={isPending}
              name="password"
              defaultValue={state.data.password}
              placeholder="Password"
              className={`${state.errorType === 2 || state.errorType === 4 ? "bg-red-600" : ""} w-full gap-2 flex rounded-br-full bg-accent text-background outline-0   pl-15 py-5 items-center justify-center  placeholder:text-background/50 focus:bg-primary`}></input>{" "}
            <Lock className="absolute left-5 text-background/50" size={25} />
          </label>
        </div>
      </div>
      {typeof state.errorType === "number" && (
        <strong className="text-red-500 starting:h-0 h-10 transition-all duration-200 px-5 flex gap-2">
          <MessageCircleWarning /> {ERROR_STROKES[state.errorType]}
        </strong>
      )}
      <Link
        href={"/login"}
        type="submit"
        className="w-50 border-accent text-center  border py-2 text-accent bg-background rounded-r-full">
        Log In
      </Link>
    </form>
  );
}
