import CartProductList from "./CartProductList";
import { useCartProducts } from "./useCartProducts";

export default function CartPractice() {
  const { cartProducts } = useCartProducts();

  console.log(cartProducts.data);
  return (
    <div className="border box-border rounded-md w-full max-w-3xl p-4">
      <header>
        <title>상품 목록 조회 시스템</title>
      </header>

      <div className="flex justify-between items-center border-b box-border py-2">
        <span className="font-semibold">상품 목록</span>
        <span className="">
          {cartProducts.isError
            ? ""
            : `${cartProducts.data?.products.length}개`}
        </span>
      </div>
      <div>
        {cartProducts.isPending ? (
          <p>상품을 불러오는 중입니다.</p>
        ) : cartProducts.isError ? (
          <div className="flex flex-col flex-1 justify-center items-center">
            <p>상품을 불러오지 못했습니다.</p>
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
          cartProducts.data.products.map((prev) => (
            <CartProductList key={prev.id} prev={prev} />
          ))
        )}
      </div>
    </div>
  );
}
