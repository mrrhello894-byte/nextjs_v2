'use client'
import { addToCart, ItemType } from "@/redux/features/cart/cartSlice";
import { useAppDispatch } from "@/redux/hook";


export default function ProductCardComponent({id, title, category, price, images}:ItemType) {
    
    const dispatch = useAppDispatch();

  return (
   <div className="h-screen w-full flex items-center justify-center  bg-gray-200 dark:bg-gray-800">
  {/* product card */}
  <article className="max-w-sm w-full bg-white rounded-lg shadow-lg overflow-hidden dark:bg-gray-700">
    <div>
      <img
        className="object-cover h-64 w-full"
        src={images[0]}
        alt={title}
      />
    </div>
    <div className="flex flex-col gap-1 mt-4 px-4">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-50">
        {title}
      </h2>
      <span className="font-normal text-gray-600 dark:text-gray-300">
        {category}
      </span>
      <span className="font-semibold text-gray-800 dark:text-gray-50">{price}</span>
    </div>
    <div className="flex gap-4 mt-4 px-4">
      <span className="sr-only">Colors available</span>
      <button
        aria-label="Yellow"
        className="p-1 border border-gray-200 dark:border-gray-500 rounded-full cursor-pointer bg-yellow-500 dark:bg-yellow-400"
      />
      <button
        aria-label="Red"
        className="p-1 border border-gray-200 dark:border-gray-500 rounded-full cursor-pointer bg-red-500 dark:bg-red-400"
      />
      <button
        aria-label="Blue"
        className="p-1 border border-gray-200 dark:border-gray-500 rounded-full cursor-pointer bg-blue-500 dark:bg-blue-400"
      />
      <button
        aria-label="Black"
        className="p-1 border border-gray-200 dark:border-gray-500 rounded-full cursor-pointer bg-gray-800 dark:bg-gray-600"
      />
    </div>
    <div className="mt-4 p-4 border-t border-gray-200 dark:border-gray-500">
      <button
      onClick={()=> dispatch(addToCart({
        id: id,
        title: title   ,  
        category: category,
        price: price,
        images: images
      }))}
      className="w-full flex justify-between items-center font-bold cursor-pointer hover:underline text-gray-800 dark:text-gray-50">
        <span className="text-base">Add to Cart</span>
        <svg
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 6v6m0 0v6m0-6h6m-6 0H6"
          />
        </svg>
      </button>
    </div>
  </article>
</div>

  )
}