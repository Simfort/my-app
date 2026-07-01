export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main className="h-screen flex items-center justify-center flex-col relative w-full overflow-hidden">
      <div className="max-sm:size-50 bg-primary  size-70 absolute -left-4 -top-20 rounded-full"></div>{" "}
      <div className="max-sm:size-50 bg-accent  size-70 absolute -left-20 top-10 rounded-full"></div>
      <div className="max-sm:size-50 bg-primary  size-70 absolute -right-4 -bottom-20 rounded-full"></div>{" "}
      <div className="max-sm:size-50 bg-accent  size-70 absolute -right-20 bottom-10 rounded-full"></div>
      {children}
    </main>
  );
}
