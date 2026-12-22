import { useCartStore } from "../../stores/useCartStore";
import CartItemList from "./CartItemList";
import { CartProductList } from "./CartProductList";
// import CartProductList from "./CartProductList";
import { useCartProducts } from "./useCartProducts";

export default function CartPractice() {
  const cartItems = useCartStore((state) => state.cartItems);
  const { cartProducts } = useCartProducts();

  console.log(cartItems);
  return (
    <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] w-full max-w-4xl gap-2">
      <div className="border box-border rounded-md w-full max-w-3xl p-4">
        <header>
          <title>상품 목록 조회 시스템</title>
        </header>

        <div className="flex justify-between items-center border-b box-border py-2">
          <span className="font-semibold">상품 목록</span>
          <span className="">
            {cartProducts.isSuccess && `${cartProducts.data.products.length}개`}
          </span>
        </div>
        <div>
          {cartProducts.isPending ? (
            <p>상품을 불러오는 중입니다.</p>
          ) : cartProducts.isError ? (
            <div className="flex flex-col flex-1 justify-center items-center">
              <p>{cartProducts.error.message}</p>
              <button
                type="button"
                onClick={() => cartProducts.refetch()}
                className="px-2 py-1 border box-border rounded-md bg-[#103E4C] text-white enabled:hover:cursor-pointer enabled:active:translate-y-0.5 disabled:opacity-30"
                disabled={cartProducts.isFetching}
              >
                다시 시도
              </button>
            </div>
          ) : cartProducts.data.products.length === 0 ? (
            <p>표시할 상품이 없습니다.</p>
          ) : (
            <div className="md:h-112 md:overflow-scroll md:scrollbar-none md:[&::-webkit-scrollbar]:hidden">
              {cartProducts.data.products.map((prev) => (
                <CartProductList key={prev.id} prev={prev} />
              ))}
            </div>
          )}
        </div>
      </div>
      <CartItemList cartProductList={cartProducts.data?.products} />
    </div>
  );
}
