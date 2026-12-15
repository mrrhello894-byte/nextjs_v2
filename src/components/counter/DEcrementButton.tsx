"use client";

import { Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { decrement } from "@/redux/features/counter/CounterSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hook";

export default function DecrementButton() {
  const dispatch = useAppDispatch();
  const amount = useAppSelector((state) => state.counter.amount);

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
    //   disabled={amount <= 0}
      onClick={() => dispatch(decrement())}
      aria-label="Decrement count"
      className="cursor-pointer gap-2 rounded-xl px-5 font-bold shadow-xs transition-transform active:scale-95"
    >
      <Minus className="size-4" />

    </Button>
  );
}
