import { ArrowLeft, ColumnsSettings } from "lucide-react";
import Link from "next/link";

export default async function HeaderSkeleton() {
  return (
    <header className="flex sticky top-0 z-1 p-5 pt-10 justify-between ">
      <Link className="bg-secondary rounded-full p-2" href={"/"}>
        <ArrowLeft />
      </Link>
      <div className="capitalize w-20  bg-light-foreground h-5 text-2xl"></div>
      <button className="bg-secondary rounded-full p-2">
        <ColumnsSettings />
      </button>
    </header>
  );
}
