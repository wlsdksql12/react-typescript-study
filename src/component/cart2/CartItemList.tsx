import { useCartStore } from "../../stores/useCartStore";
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
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  const removeCartItem = useCartStore((state) => state.removeCartItem);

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

  const checkStock = (id: number, stock: number) => {
    const item = cartItems.find((prev) => prev.productId === id);

    if (item === undefined) return false;

    if (stock === 0) {
      return (
        <p className="text-sm text-center text-red-500">
          현재 품절된 상품입니다.
        </p>
      );
    } else if (item.quantity > stock) {
      return (
        <p className="text-sm text-center text-red-500">
          현재 재고는 {stock}입니다. 수량을 {item.quantity - stock}개 줄여
          주세요.
        </p>
      );
    }

    return false;
  };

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
              {cartList.map((prev) => (
                <div
                  key={prev.id}
                  className="flex flex-col gap-2.5 border-b box-border px-1 py-3"
                >
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                      <span className="font-semibold">{prev.title}</span>
                      <span className="text-sm">
                        단가 ${prev.price.toFixed(2)}
                      </span>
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
                        disabled={
                          (cartItems.find((item) => item.productId === prev.id)
                            ?.quantity ?? 0) <= 1
                        }
                      >
                        ━
                      </button>
                      <span>
                        {
                          cartItems.find((item) => item.productId === prev.id)
                            ?.quantity
                        }
                        개
                      </span>
                      <button
                        type="button"
                        onClick={() => increaseQuantity(prev.id, prev.stock)}
                        className="border border-[#DCE5E0] box-border rounded-md px-2.5 py-1.5 enabled:hover:bg-[#E9F3EC] enabled:hover:border-[#E4EEE8]
                    enabled:hover:cursor-pointer disabled:bg-[#EDF0EE] disabled:border-[#EDF1EF] disabled:opacity-30 disabled:cursor-not-allowed"
                        disabled={
                          (cartItems.find((item) => item.productId === prev.id)
                            ?.quantity ?? 0) >= prev.stock
                        }
                      >
                        ╋
                      </button>
                    </div>
                    <span className="text-sm">
                      소계{" "}
                      <span className="font-semibold">
                        $
                        {cartItems
                          .filter((item) => item.productId === prev.id)
                          .reduce((acc, cur) => {
                            return acc + cur.quantity * prev.price;
                          }, 0)
                          .toFixed(2)}
                      </span>
                    </span>
                  </div>
                  {checkStock(prev.id, prev.stock)}
                </div>
              ))}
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
