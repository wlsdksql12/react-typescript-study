import { useCompareStore } from "../../stores/useCompareStore";
import CompareList from "./CompareList";
import { CompareProductItem } from "./CompareProductItem";
import { useCompareProducts } from "./useCompareProducts";

export default function ComparePractice() {
  const { products } = useCompareProducts();
  const productIds = useCompareStore((state) => state.productIds);

  return (
    <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_400px] gap-2 w-full max-w-4xl">
      <div className="border box-border rounded-md w-full max-w-3xl p-4 h-150">
        <div className="flex justify-between items-center">
          <span className="text-[18px] font-semibold">상품 목록</span>
          <span>총 {products.data?.products.length}개</span>
        </div>
        {products.isPending ? (
          <p>상품을 불러오는 중입니다.</p>
        ) : products.isError ? (
          <>
            <p>{products.error.message}</p>

            <button
              type="button"
              onClick={() => products.refetch()}
              disabled={products.isFetching}
            >
              다시 시도
            </button>
          </>
        ) : products.data.products.length === 0 ? (
          <p>표시할 상품이 없습니다.</p>
        ) : (
          <div className="mt-2.5 h-130 overflow-y-scroll overflow-x-hidden ">
            {products.data.products.map((prev) => (
              <CompareProductItem key={prev.id} prev={prev} />
            ))}
          </div>
        )}
      </div>
      <CompareList
        key={productIds.length >= 2 ? "ready" : "waiting"}
        productIds={productIds}
        products={products}
      />
    </div>
  );
}
