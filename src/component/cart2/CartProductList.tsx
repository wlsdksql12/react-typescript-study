import { memo } from "react";
import { useCartStore } from "../../stores/useCartStore";
import type { cartProductData } from "./cartProduct.schema";

interface CartProductListProp {
  prev: cartProductData;
}

export const CartProductList = memo(function CartProductList({
  prev,
}: CartProductListProp) {
  const addCartItem = useCartStore((prev) => prev.addToCart);

  const item_qty = useCartStore(
    (state) =>
      state.cartItems.find((item) => item.productId === prev.id)?.quantity ?? 0,
  );

  console.log(`${prev.id} 리렌더링`);
  return (
    <div className="flex justify-between items-center border-b">
      <div className="py-4 flex flex-col gap-1.5">
        <span className="wrap-anywhere">{prev.title}</span>
        <div className="whitespace-nowrap shrink-0">
          <span className="text-sm">${prev.price.toFixed(2)} </span>
          <span
            className={`px-1 py-1 border-0 box-border rounded-md text-sm ${prev.stock <= 0 ? "bg-[#FFEDE0] text-[#923914]" : "bg-[#E5F5EC] text-[#22563F]"}
          `}
          >
            {prev.stock <= 0 ? "품절" : `재고 ${prev.stock}개`}
          </span>
        </div>
      </div>
      <button
        type="button"
        onClick={() => addCartItem(prev.id, prev.stock)}
        className="border box-border rounded-md px-5 py-2 bg-[#145848] text-white enabled:hover:cursor-pointer enabled:hover:bg-[#083C31]
        disabled:bg-[#EBEFEE] disabled:text-[#5C6C6B] disabled:opacity-30 disabled:cursor-not-allowed"
        disabled={prev.stock <= 0 || item_qty >= prev.stock}
      >
        {prev.stock <= 0
          ? "품절"
          : item_qty >= prev.stock
            ? "최대 수량"
            : "담기"}
      </button>
    </div>
  );
});
