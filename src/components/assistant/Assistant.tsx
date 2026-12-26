"use client";

import { useState } from "react";
import { MessageSquare } from "lucide-react";
import ChatWindow from "./ChatWindow";

export default function Assistant() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open recycling assistant"
        className={`fixed right-4 bottom-4 z-30 flex size-15 cursor-pointer items-center justify-center rounded-[18px] border-2 border-forest bg-lime text-forest md:right-6 md:bottom-6 ${
          open ? "invisible" : ""
        }`}
      >
        <MessageSquare size={27} />
      </button>
      <ChatWindow open={open} onClose={() => setOpen(false)} />
    </>
  );
}
