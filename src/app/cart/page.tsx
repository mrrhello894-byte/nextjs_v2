"use client"
import { useAppSelector } from "@/redux/hook"

export default function CartPage() {
    const amount =  useAppSelector((select)=> select.counter.amount)
  return (
    <div>
      Amount RN: {amount}  ❤️😘
    </div>
  )
}
