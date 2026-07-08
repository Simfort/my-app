export default function MessageSkeleton() {
  return (
    <div className="flex flex-col gap-10 w-full h-screen items-center  p-4">
      {new Array(10).fill(null).map((_, index) => (
        <div
          key={index}
          className={`${index % 2 === 0 ? "ml-auto" : "mr-auto"} w-1/3 h-9 rounded-full bg-light-foreground`}></div>
      ))}
    </div>
  );
}
