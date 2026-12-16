// 'use client'

// import { useAppSelector } from "@/redux/hook"
// import ProductCardComponent from "../products/ProductCardComponent"

// export default function CartComponent() {

//   const carts = useAppSelector((state)=> state.cart)

//   return (
//     <div>
//       <h1 className="text-2xl font-bold ">Carts ({carts.totalQty})</h1>

//       {/* display item when addToCart */}
//       <h2>TotalAmount: {carts.totalAmount}</h2>
//       <h3>TotalQuantity: {carts.totalQty}</h3>
//       {
//         carts.items.map(
//           (item) => (
//             <ProductCardComponent
//               id={item.id}
//               title={item.title}
//               category={item.category}
//               price={item.price}
//               images={item.images}/>
//           )
//         )
//       }
//     </div>
//   )
// }



'use client'

import { useAppDispatch, useAppSelector } from "@/redux/hook"
import { deleteFromCart } from "@/redux/features/cart/cartSlice"
import ProductCardComponent from "../products/ProductCardComponent"

export default function CartComponent() {
  const dispatch = useAppDispatch()
  const carts = useAppSelector((state) => state.cart)

  return (
    <div className="space-y-4 p-4">
      <h1 className="text-2xl font-bold">Carts ({carts.totalQty})</h1>

      {/* display item when addToCart */}
      <h2>TotalAmount: {carts.totalAmount}</h2>
      <h3>TotalQuantity: {carts.totalQty}</h3>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {carts.items.map((item) => (
          <div key={item.id} className="space-y-2 rounded border p-3">
            <ProductCardComponent
              id={item.id}
              title={item.title}
              category={item.category}
              price={item.price}
              images={item.images}
            />

            <button
              type="button"
              onClick={() => dispatch(deleteFromCart(item.id))}
              className="rounded bg-red-600 px-3 py-1.5 text-sm text-white hover:bg-red-700"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}