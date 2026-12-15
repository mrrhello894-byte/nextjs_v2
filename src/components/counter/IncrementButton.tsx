"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { increment } from "@/redux/features/counter/CounterSlice";
import { useAppDispatch } from "@/redux/hook";

export default function IncrementButton() {
  const dispatch = useAppDispatch();

  return (
    <Button
      type="button"
      size="lg"
      onClick={() => dispatch(increment())}
      aria-label="Increment count"
      className="cursor-pointer gap-2 rounded-xl px-5 font-bold shadow-xs transition-transform active:scale-95"
    >
      <Plus className="size-4" />
      
    </Button>
  );
}
