import { useForm } from "react-hook-form";
import type { productSearchReviewData } from "./productReview.schema";
import { useProductReview } from "./useProductReview";

export default function ProductListReview() {
  const { products } = useProductReview();
  const { register } = useForm<productSearchReviewData>({
    defaultValues: { productName: "", productCheck: false },
  });
  console.log(products.data?.products);
  return (
    <div className="border box-border rounded-md p-4 w-full">
      <header className="flex justify-between">
        <span>상품 목록</span>
        <span>검색결과 3 / 3</span>
      </header>
      <input
        {...register("productName")}
        className="p-1.5 border box-border rounded-md w-full mt-3"
        placeholder="상품명 검색"
      />
      <div className="flex gap-2.5 my-3 ">
        <select className="p-1.5 border box-border rounded-md w-full">
          <option>전체 카테고리</option>
          <option>화장품</option>
          <option>향수</option>
          <option>가구</option>
          <option>식료품</option>
        </select>
        <button
          type="button"
          className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
        >
          검색 초기화
        </button>
      </div>
      <label htmlFor="productCheck" className="">
        <input
          type="checkbox"
          id="productCheck"
          {...register("productCheck")}
        />
        재고가 있는 상품만 보기
      </label>
      <hr />
      {products.isPending ? (
        <p>상품 목록을 불러오는중입니다.</p>
      ) : products.isError ? (
        <p>상품 목록을 불러오지 못했습니다.</p>
      ) : products.data.products.length === 0 ? (
        <p>상품이 없습니다.</p>
      ) : (
        products.data.products.map((prev) => (
          <div
            key={prev.id}
            className="border box-border rounded-md p-1 mb-2.5"
          >
            <span className="my-1">{prev.title}</span>
            <div className="flex justify-between">
              <span className="text-sm">
                ID:{prev.id} / {prev.category}
              </span>
              <span className="text-sm">${prev.price}</span>
            </div>
            <div>
              <span>재고 {prev.stock}개</span>
              <div className="flex justify-self-end gap-1.5">
                <button
                  type="button"
                  className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
                >
                  수정
                </button>
                <button
                  type="button"
                  className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
                >
                  삭제
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
