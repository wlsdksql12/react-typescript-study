import { useCartStore } from "../../stores/useCartStore";
import type { cartProductData } from "./cartProduct.schema";

interface CartItemListProp {
  cartProductList: cartProductData[] | undefined;
}

export default function CartItemList({ cartProductList }: CartItemListProp) {
  const cartItems = useCartStore((state) => state.cartItems);
  const cartList = cartProductList?.filter((prev) =>
    cartItems.find((item) => item.productId === prev.id),
  );

  console.log(cartProductList);
  console.log(cartItems);
  console.log(cartList);
  return (
    <div className="border box-border rounded-md w-full md:max-w-96 p-4">
      <div className="flex justify-between items-center p-2 border-b box-border">
        <span className="font-semibold">장바구니</span>
        <span className="text-sm">{cartItems.length}종류</span>
      </div>
      <div className="flex flex-col h-full">
        {cartItems.length === 0 ? (
          <p className="flex flex-1 justify-center items-center">
            장바구니가 비어 있습니다.
          </p>
        ) : cartItems.length !== 0 && cartProductList === undefined ? (
          <p className="flex flex-1 justify-center items-center">
            상품 정보를 불러오는 중입니다.
          </p>
        ) : cartList === undefined || cartItems.length !== 0 ? (
          <p className="flex flex-1 justify-center items-center">
            상품 정보를 표시할 수 없습니다.
          </p>
        ) : (
          cartList.map((prev) => (
            <div
              key={prev.id}
              className="flex justify-between items-center border-b box-border px-1 py-3"
            >
              <div className="flex flex-col gap-1.5">
                <span>{prev.title}</span>
                <span>단가 ${prev.price.toFixed(2)}</span>
              </div>
              <span>
                {cartItems.find((item) => item.productId === prev.id)?.quantity}
                개
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
