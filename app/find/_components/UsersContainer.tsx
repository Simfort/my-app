"use client";
import { useUsers } from "@/lib/store/useUsers";
import UserItem from "./UserItem";
import { Loader, UserRoundSearch } from "lucide-react";
import { useEffect, useId } from "react";
import { useProfile } from "@/lib/store/useProfile";

export default function UsersContainer() {
  const { users, isPending, setPage, currentPage, remaining } = useUsers();
  const idMain = useId();
  const { load } = useProfile();

  useEffect(() => {
    load();
  }, []);

  if (isPending)
    return (
      <main className="starting:opacity-0 opacity-100 duration-500 transition-opacity flex items-center justify-center h-full">
        <Loader size={50} className="animate-spin text-primary" />
      </main>
    );

  return (
    <main
      key={idMain}
      className="py-5 starting:opacity-0 opacity-100 duration-500 transition-opacity">
      <h3>Users</h3>
      {users.length ? (
        <ul className="mt-4 flex flex-col gap-5">
          {users.map((user, index) => (
            <UserItem user={user} key={index} />
          ))}
          {remaining > 0 && (
            <button
              className="text-primary"
              onClick={() => setPage(currentPage + 1)}>
              Смотреть еще
            </button>
          )}
        </ul>
      ) : (
        <section className="h-full flex flex-col py-20 items-center justify-center">
          <UserRoundSearch className="text-accent" size={100} />
          <h2 className="text-center text-3xl text-primary/20"> Not found</h2>
        </section>
      )}
    </main>
  );
}
