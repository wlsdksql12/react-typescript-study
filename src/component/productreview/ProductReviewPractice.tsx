import { useState } from "react";
import ProductCreateReview from "./ProductCreateReview";
import ProductListReview from "./ProductListReview";
import { useProductReview } from "./useProductReview";

export default function ProductReviewPractice() {
  const { products } = useProductReview();
  const [productCreateCheck, setProductCreateCheck] = useState(false);
  const saleList =
    products.data?.products.filter((prev) => prev.stock !== 0) ?? [];
  const soldOut =
    products.data?.products.filter((prev) => prev.stock === 0) ?? [];
  return (
    <div className="border box-border rounded-md p-4 w-full max-w-4xl">
      <header>
        <span className="font-semibold">상품 관리 시스템</span>
      </header>
      <div className="flex justify-between my-2.5 gap-2.5">
        <div className="flex flex-1 flex-col bg-black rounded-md w-30 h-auto p-1.5">
          <span className="text-white">전체 상품</span>
          <span className="text-white">{products.data?.products.length}개</span>
        </div>
        <div className="flex flex-1 flex-col bg-green-500 rounded-md w-30 h-auto p-1.5">
          <span>판매 가능</span>
          <span>{saleList.length}개</span>
        </div>
        <div className="flex flex-1 flex-col bg-red-500 rounded-md w-30 h-auto p-1.5">
          <span>품절</span>
          <span>{soldOut.length}개</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-[250px_minmax(0,1fr)]">
        <ProductCreateReview
          products={products}
          setProductCreateCheck={setProductCreateCheck}
        />
        <ProductListReview
          products={products}
          productCreateCheck={productCreateCheck}
        />
      </div>
    </div>
  );
}
