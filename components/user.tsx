import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";

export function User({ username }: { username: string }) {
  if (!username.trim()) {
    return (
      <div className="flex flex-col justify-center items-center gap-4">
        <Skeleton className="h-24 w-24 rounded-full" />
        <Skeleton className="h-4 w-62" />
      </div>
    );
  }

  return (
    <div className="flex flex-col justify-center items-center gap-4">
      <Image
        src={`https://api.dicebear.com/11.x/lorelei/svg?seed=${username}`}
        alt="Avatar"
        width={96}
        height={96}
        unoptimized
      />
      <h2>
        You are <span className="font-bold">{username.toUpperCase()}</span>
      </h2>
    </div>
  );
}
