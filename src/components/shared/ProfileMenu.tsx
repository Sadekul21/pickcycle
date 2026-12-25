"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { getProfileLink } from "@/lib/dashboard";
import type { User } from "@/types/user";
import UserAvatar from "./UserAvatar";

type Props = {
  user: User;
  onLogout: () => void;
};

export default function ProfileMenu({ user, onLogout }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex min-h-11 cursor-pointer items-center gap-2.5 text-[15px] font-bold"
      >
        <UserAvatar name={user.name} image={user.image} />
        <span className="max-w-40 truncate">{user.name}</span>
        <ChevronDown size={18} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-full right-0 z-20 mt-2 w-60 rounded-2xl border border-line bg-white p-2 text-[15px] text-forest shadow-lg">
            <p className="truncate border-b border-line px-3 pt-1.5 pb-3 text-sm text-muted">
              {user.email}
            </p>
            <Link
              href={getProfileLink(user.role)}
              onClick={() => setOpen(false)}
              className="mt-1.5 flex min-h-11 items-center gap-3 rounded-xl px-3 font-semibold hover:bg-soft"
            >
              <UserRound size={18} /> Profile
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 font-semibold hover:bg-soft"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
