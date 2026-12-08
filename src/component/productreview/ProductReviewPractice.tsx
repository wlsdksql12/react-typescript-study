import ProductCreateReview from "./ProductCreateReview";
import ProductListReview from "./ProductListReview";

export default function ProductReviewPractice() {
  return (
    <div className="border box-border rounded-md p-4 w-full max-w-4xl">
      <header>
        <span>상품 관리 시스템</span>
      </header>
      <div className="flex justify-between my-2.5 gap-2.5">
        <div className="flex flex-1 flex-col bg-black rounded-md w-30 h-auto p-1.5">
          <span className="text-white">전체 상품</span>
          <span className="text-white">3개</span>
        </div>
        <div className="flex flex-1 flex-col bg-green-500 rounded-md w-30 h-auto p-1.5">
          <span>판매 가능</span>
          <span>2개</span>
        </div>
        <div className="flex flex-1 flex-col bg-red-500 rounded-md w-30 h-auto p-1.5">
          <span>품절</span>
          <span>1개</span>
        </div>
      </div>
      <ProductCreateReview />
      <ProductListReview />
    </div>
  );
}
