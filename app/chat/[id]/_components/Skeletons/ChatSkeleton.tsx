export default function ChatSkeleton() {
  return (
    <div className="mt-2 flex flex-col items-center relative bg-background p-5 rounded-t-[50px]">
      {" "}
      <div className="bg-secondary rounded-full inline-block text-light-foreground/50 absolute p-2 -top-5 ">
        Today
      </div>
    </div>
  );
}
