import { Loader } from "lucide-react";

export default function Loading() {
  return (
    <div className="h-screen w-full flex items-center bg-background justify-center fixed inset-0">
      <Loader className="animate-spin size-10 text-primary" />
    </div>
  );
}
