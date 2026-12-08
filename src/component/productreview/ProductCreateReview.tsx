import { useForm } from "react-hook-form";
import type { productCreateReviewData } from "./productReview.schema";

export default function ProductCreateReview() {
  const { register, handleSubmit, reset } = useForm<productCreateReviewData>({
    defaultValues: {
      title: "",
      price: 0,
      stock: 0,
      category: "",
    },
  });
  return (
    <div className="border box-border rounded-md p-4">
      <header>
        <span>새 상품 등록</span>
      </header>
      <hr />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="title" className="text-sm">
          상품명
        </label>
        <input
          {...register("title")}
          id="title"
          className="p-1.5 border box-border rounded-md"
          placeholder="상품명을 입력하세요."
        />
        <div className="flex justify-between gap-2">
          <div className="flex flex-col flex-1">
            <label htmlFor="price" className="text-sm">
              판매가격 ($)
            </label>
            <input
              {...register("price")}
              id="price"
              className="p-1.5 border box-border rounded-md"
              placeholder="0.00"
            />
          </div>
          <div className="flex flex-col flex-1">
            <label htmlFor="quantity" className="text-sm">
              재고 수량
            </label>
            <input
              {...register("stock")}
              id="quantity"
              className="p-1.5 border box-border rounded-md"
              placeholder="0"
            />
          </div>
        </div>
        <label htmlFor="category" className="text-sm">
          카테고리
        </label>
        <select id="category" className="p-1.5 border box-border rounded-md">
          <option>카테고리를 선택해주세요.</option>
          <option>화장품</option>
          <option>향수</option>
          <option>가구</option>
          <option>식료품</option>
        </select>
        <div className="flex justify-end gap-2.5 mt-3">
          <button
            type="button"
            className="px-2 py-1 border box-border rounded-md bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          >
            초기화
          </button>
          <button
            type="submit"
            className="px-2 py-1 border box-border rounded-md bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          >
            상품 등록
          </button>
        </div>
      </div>
    </div>
  );
}
