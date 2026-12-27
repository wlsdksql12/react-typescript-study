import { useCartStore } from "../../stores/useCartStore";
import { CartItemRow } from "./CartItemRow";
import type { cartProductData } from "./cartProduct.schema";

interface CartItemListProp {
  cartProductList: cartProductData[] | undefined;
  isPending: boolean;
}

export default function CartItemList({
  cartProductList,
  isPending,
}: CartItemListProp) {
  const cartItems = useCartStore((state) => state.cartItems);
  const cartList = cartProductList?.filter((prev) =>
    cartItems.find((item) => item.productId === prev.id),
  );

  const totalPrice = () => {
    if (cartItems.length === 0) return "$0.00";
    if (isPending) return "계산중";

    const total = cartItems.reduce<number | undefined>((acc, cur) => {
      const price = cartList?.find((prev) => prev.id === cur.productId)?.price;

      if (acc === undefined) return undefined;
      if (price === undefined) return undefined;

      return acc + cur.quantity * price;
    }, 0);

    if (total === undefined) return "계산불가";

    return "$" + total.toFixed(2);
  };

  console.log("CartItemList 렌더링");
  return (
    <div className="border box-border rounded-md w-full md:max-w-96 p-4">
      <div className="flex justify-between items-center p-2 border-b box-border">
        <span className="font-semibold">장바구니</span>
        <span className="text-sm">{cartItems.length}종류</span>
      </div>
      <div className="flex flex-col md:h-96">
        {cartItems.length === 0 ? (
          <p className="flex flex-1 justify-center items-center">
            장바구니가 비어 있습니다.
          </p>
        ) : isPending ? (
          <p className="flex flex-1 justify-center items-center">
            상품 정보를 불러오는 중입니다.
          </p>
        ) : cartList === undefined || cartList.length === 0 ? (
          <p className="flex flex-1 justify-center items-center">
            상품 정보를 표시할 수 없습니다.
          </p>
        ) : (
          <>
            <div className="md:h-96 md:overflow-scroll md:scrollbar-none md:[&::-webkit-scrollbar]:hidden mb-2.5">
              {cartList.map((prev) => {
                const cartItem = cartItems.find(
                  (item) => item.productId === prev.id,
                );

                return (
                  <CartItemRow key={prev.id} prev={prev} cartItem={cartItem} />
                );
              })}
            </div>
          </>
        )}
      </div>
      <div className="p-2 border box-border rounded-md bg-[#133F36]">
        <div className="flex justify-between items-center">
          <span className="text-[#E0EEE7]">전체 수량</span>
          <span className="text-white">
            {cartItems.reduce((acc, cur) => {
              return acc + cur.quantity;
            }, 0)}
            개
          </span>
        </div>
        <hr className="" />
        <div className="flex justify-between items-center">
          <span className="text-[#E0EEE7]">전체 금액</span>
          <span className="text-[#C0F6CE] text-[20px] font-semibold">
            {totalPrice()}
          </span>
        </div>
      </div>
    </div>
  );
}
