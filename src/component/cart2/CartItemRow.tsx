import { memo } from "react";
import type { cartProductData } from "./cartProduct.schema";
import { useCartStore, type CartItem } from "../../stores/useCartStore";

interface CartItemRowProps {
  prev: cartProductData;
  cartItem: CartItem | undefined;
}

export const CartItemRow = memo(function CartItemRow({
  prev,
  cartItem,
}: CartItemRowProps) {
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeCartItem = useCartStore((state) => state.removeCartItem);

  const checkStock = (cartItem: CartItem | undefined, stock: number) => {
    if (cartItem === undefined) return false;

    if (stock === 0) {
      return (
        <p className="text-sm text-center text-red-500">
          현재 품절된 상품입니다.
        </p>
      );
    } else if (cartItem.quantity > stock) {
      return (
        <p className="text-sm text-center text-red-500">
          현재 재고는 {stock}개입니다. 수량을 {cartItem.quantity - stock}개 줄여
          주세요.
        </p>
      );
    }

    return false;
  };

  const checkPrice = (qty: number | undefined, price: number) => {
    if (qty === undefined) return "계산불가";

    return `$${(qty * price).toFixed(2)}`;
  };

  console.log(`${prev.id} 리렌더링`);
  return (
    <div
      key={prev.id}
      className="flex flex-col gap-2.5 border-b box-border px-1 py-3"
    >
      <div className="flex justify-between items-center">
        <div className="flex flex-col">
          <span className="font-semibold">{prev.title}</span>
          <span className="text-sm">단가 ${prev.price.toFixed(2)}</span>
        </div>
        <button
          type="button"
          onClick={() => removeCartItem(prev.id)}
          className="border-0 box-border bg-transparent rounded-md enabled:hover:cursor-pointer enabled:hover:bg-[#FFF0EB] enabled:hover:text-[#A03A28]
                  p-1"
        >
          삭제
        </button>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex justify-between items-center gap-2.5">
          <button
            type="button"
            onClick={() => decreaseQuantity(prev.id)}
            className="border border-[#DCE5E0] box-border rounded-md px-2.5 py-1.5 enabled:hover:bg-[#E9F3EC] enabled:hover:border-[#E4EEE8]
                    enabled:hover:cursor-pointer disabled:bg-[#EDF0EE] disabled:border-[#EDF1EF] disabled:opacity-30 disabled:cursor-not-allowed"
            disabled={(cartItem?.quantity ?? 0) <= 1}
          >
            ━
          </button>
          <span>{cartItem?.quantity}개</span>
          <button
            type="button"
            onClick={() => increaseQuantity(prev.id, prev.stock)}
            className="border border-[#DCE5E0] box-border rounded-md px-2.5 py-1.5 enabled:hover:bg-[#E9F3EC] enabled:hover:border-[#E4EEE8]
                    enabled:hover:cursor-pointer disabled:bg-[#EDF0EE] disabled:border-[#EDF1EF] disabled:opacity-30 disabled:cursor-not-allowed"
            disabled={(cartItem?.quantity ?? 0) >= prev.stock}
          >
            ╋
          </button>
        </div>
        <span className="text-sm">
          소계{" "}
          <span className="font-semibold">
            {checkPrice(cartItem?.quantity, prev.price)}
          </span>
        </span>
      </div>
      {checkStock(cartItem, prev.stock)}
    </div>
  );
});
