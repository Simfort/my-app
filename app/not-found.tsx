import Link from "next/link";

export default function NotFound() {
  return (
    <div className="w-full flex flex-col items-center text-center justify-center p-5 h-screen">
      <h3 className="text-primary">Blurry</h3>
      <h1 className="text-5xl">Page not found</h1>
      <div className="text-7xl">404</div>
      <Link href={"/"}>Home</Link>
    </div>
  );
}
