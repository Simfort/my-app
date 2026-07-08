export default function ChatsContainerSkeleton() {
  return (
    <section className="py-5">
      <div className="h-5 w-20 bg-light-foreground"></div>
      <div className="flex mt-5 flex-col gap-5">
        {" "}
        {new Array(10).fill(null).map((_, index) => (
          <div className="h-10 w-full bg-light-foreground" key={index}></div>
        ))}
      </div>
    </section>
  );
}
