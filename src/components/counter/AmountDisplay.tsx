"use client";

import { useAppSelector } from "@/redux/hook";
import DecrementButton from "./DEcrementButton";
import IncrementButton from "./IncrementButton";
import Link from "next/link";

export default function AmountDisplay() {
  const amount = useAppSelector((state) => state.counter.amount);

  return (
    <div className="flex min-w-36 flex-col gap-2 items-center justify-center rounded-xl border border-border bg-card px-6 py-4 shadow-xs">
      <span className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
        Count Up and Down
      </span>
      <span
        className="mt-1 font-mono gap-3 grid grid-cols-3 text-center text-4xl font-bold tracking-tight text-foreground tabular-nums"
        aria-live="polite"
      >
        <DecrementButton/>
        {amount}
        <IncrementButton/>
        <Link href='/cart' className="col-span-3 text-sm ">
         
        </Link>
      </span>
    </div>
  );
}
