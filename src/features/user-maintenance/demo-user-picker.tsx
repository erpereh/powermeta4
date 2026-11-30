"use client";

import { ArrowRight, Search, Users } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { Avatar, EmptyState, Input, Surface } from "@/components/system";

import { matchesDemoUser, type DemoUserIdentity } from "./demo-users";

export function DemoUserPicker({
  users,
  onSelect,
  focusHeading,
}: {
  users: readonly DemoUserIdentity[];
  onSelect: (userId: string) => void;
  focusHeading: boolean;
}) {
  const [query, setQuery] = useState("");
  const headingId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const matchedUsers = users.filter((candidate) => matchesDemoUser(candidate, query));

  useEffect(() => {
    if (focusHeading) heading.current?.focus();
  }, [focusHeading]);

  return (
    <section className="mx-auto max-w-2xl space-y-4" aria-labelledby={headingId}>
      <div className="space-y-1">
        <h2
          id={headingId}
          ref={heading}
          tabIndex={-1}
          className="text-base font-semibold focus:outline-none"
        >
          Seleccionar usuario
        </h2>
        <p className="text-sm text-muted-foreground">
          Los cambios se conservan mientras estás en esta vista.
        </p>
      </div>
      <Input
        type="search"
        aria-label="Buscar usuarios"
        placeholder="Buscar por nombre, ID de persona o usuario"
        leftIcon={<Search aria-hidden />}
        value={query}
        onChange={setQuery}
        classNames={{ field: "rounded-xl" }}
      />
      {matchedUsers.length ? (
        <Surface flush aria-label="Usuarios de aplicación" className="overflow-hidden">
          <ul className="divide-y divide-border/70">
            {matchedUsers.map((entry) => (
              <li key={entry.userId}>
                <button
                  type="button"
                  onClick={() => onSelect(entry.userId)}
                  className="flex w-full min-w-0 cursor-pointer items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset sm:px-4"
                >
                  <Avatar name={entry.personName} className="shrink-0" />
                  <span className="min-w-0 flex-1">
                    <span className="block wrap-break-word text-sm font-medium">
                      {entry.personName}
                    </span>
                    <span className="block wrap-break-word text-xs text-muted-foreground">
                      {entry.userId} <span aria-hidden>·</span> {entry.personId}
                    </span>
                  </span>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                </button>
              </li>
            ))}
          </ul>
        </Surface>
      ) : (
        <EmptyState icon={<Users aria-hidden />} title="No se encontraron usuarios" />
      )}
    </section>
  );
}
