export default function HeaderSkeleton() {
  return (
    <header className="flex flex-col gap-5">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-3">
          <div className="bg-light-foreground w-30 h-2"></div>
          <div className="bg-light-foreground w-30 h-2"></div>
        </div>
        <button className="p-2 size-10 bg-light-foreground rounded-full"></button>
      </div>
      <div className="bg-light-foreground w-full h-10"></div>
    </header>
  );
}
