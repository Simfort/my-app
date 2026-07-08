"use client";
import { useNavFooter } from "@/lib/store/useNavFooter";
import { Home, User } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
const buttons = [
  {
    el: <Home key={0} size={27} />,
    href: "/",
    label: "Home",
  },

  {
    el: <User key={1} size={27} />,
    href: "/profile",
    label: "Profile",
  },
];

export default function Footer() {
  const { selected, setSelected } = useNavFooter();
  useEffect(() => {
    const index = buttons.findIndex(
      (item) => window.location.pathname === item.href,
    );
    setSelected(index);
  }, []);
  return (
    <footer className="fixed  bottom-0 w-full left-0 p-5 bg-background">
      <nav className="flex justify-between">
        {" "}
        {buttons.map((item, i) => (
          <Link
            aria-label={item.label}
            href={item.href}
            onClick={() => setSelected(i)}
            className={`${selected === i ? "bg-primary text-background" : "bg-background text-light-foreground/50"} p-3 transition-colors duration-500 rounded-full `}
            key={i}>
            {item.el}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
