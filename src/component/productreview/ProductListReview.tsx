import { useForm } from "react-hook-form";
import {
  type productListReviewData,
  type productSearchReviewData,
} from "./productReview.schema";
import type { UseQueryResult } from "@tanstack/react-query";
import { useState } from "react";
import ProductEditReview from "./ProductEditReview";
import { useProductDeleteReview } from "./useProductDeleteReview";

interface ProductListReviewProps {
  products: UseQueryResult<productListReviewData, Error>;
  productCreateCheck: boolean;
}

export default function ProductListReview({
  products,
  productCreateCheck,
}: ProductListReviewProps) {
  const {
    register,
    reset,
    watch,
    formState: { isDirty },
  } = useForm<productSearchReviewData>({
    defaultValues: { productName: "", productCheck: false, category: "" },
  });

  const [productEdit, setProductEdit] = useState({
    id: 0,
    checkEdit: false,
    submitting: false,
  });

  const { productDelete } = useProductDeleteReview();

  const productsFiltered = products.data?.products.filter((prev) => {
    const searchKeyword = prev.title
      .toUpperCase()
      .includes(watch("productName").trim().toUpperCase());

    const selectCategory =
      watch("category") === ""
        ? prev.category !== watch("category")
        : prev.category === watch("category");

    const productCheckStock = watch("productCheck")
      ? prev.stock > 0
      : prev.stock >= 0;

    return searchKeyword && selectCategory && productCheckStock;
  });

  const handleEdit = (id: number) => {
    setProductEdit((prev) => ({ ...prev, id: id, checkEdit: true }));
  };

  return (
    <div className="border box-border rounded-md p-4 w-full md:h-112.5">
      <header className="flex justify-between">
        <span className="font-semibold">상품 목록</span>
        <span>
          검색결과 {productsFiltered?.length}개 /{" "}
          {products.data?.products.length}개
        </span>
      </header>
      <input
        {...register("productName")}
        className="p-1.5 border box-border rounded-md w-full mt-3"
        placeholder="상품명 검색"
      />
      <div className="flex gap-2.5 my-3 ">
        <select
          {...register("category")}
          className="p-1.5 border box-border rounded-md w-full"
        >
          <option value="">전체 카테고리</option>
          <option value="beauty">화장품</option>
          <option value="fragrances">향수</option>
          <option value="furniture">가구</option>
          <option value="groceries">식료품</option>
        </select>
        <button
          type="button"
          onClick={() => reset()}
          className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          disabled={
            products.isFetching ||
            productEdit.submitting ||
            !isDirty ||
            productCreateCheck
          }
        >
          검색 초기화
        </button>
      </div>
      <div className="flex justify-between items-center">
        <label htmlFor="productCheck" className="">
          <input
            type="checkbox"
            id="productCheck"
            {...register("productCheck")}
          />
          재고가 있는 상품만 보기
        </label>
        <button
          type="button"
          onClick={() => products.refetch()}
          className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          disabled={
            products.isFetching ||
            productEdit.submitting ||
            productDelete.isPending ||
            productCreateCheck
          }
        >
          {products.isFetching ? "새로고침중..." : "서버 새로고침"}
        </button>
      </div>
      <hr />
      <div className="md:overflow-y-scroll md:h-64 md:[scroll-width:none] md:[&::-webkit-scrollbar]:hidden">
        {!products.isPending && products.isFetching ? (
          <p className="text-sm">최신 데이터를 불러오는 중입니다...</p>
        ) : null}
        {products.isPending ? (
          <p className="text-center">상품 목록을 불러오는중입니다.</p>
        ) : products.isError ? (
          <p className="text-center text-red-500">
            상품 목록을 불러오지 못했습니다.
          </p>
        ) : products.data?.products.length === 0 ? (
          <p className="text-center text-red-500">상품이 없습니다.</p>
        ) : productsFiltered === undefined || productsFiltered.length === 0 ? (
          <p className="text-center">조건에 맞는 상품이 없습니다.</p>
        ) : (
          productsFiltered.map((prev) => (
            <div
              key={prev.id}
              className="border box-border rounded-md p-2 mb-2.5 flex flex-col gap-2"
            >
              <span className="my-1 font-semibold">{prev.title}</span>
              <div className="flex justify-between items-center">
                <span className="text-sm">
                  ID:{prev.id} ·{" "}
                  {prev.category === "beauty"
                    ? "화장품"
                    : prev.category === "fragrances"
                      ? "향수"
                      : prev.category === "furniture"
                        ? "가구"
                        : prev.category === "groceries"
                          ? "식료품"
                          : null}
                </span>
                <span className="text-sm">＄{prev.price}</span>
              </div>
              <div>
                <span
                  className={`${prev.stock === 0 ? "text-red-500" : "text-green-500"}`}
                >
                  {prev.stock === 0 ? "품절" : `재고 ${prev.stock}개`}
                </span>
                {productEdit.checkEdit && prev.id === productEdit.id ? (
                  <ProductEditReview
                    id={productEdit.id}
                    setProductEdit={setProductEdit}
                    price={prev.price}
                    stock={prev.stock}
                    productCreateCheck={productCreateCheck}
                  />
                ) : (
                  <>
                    {productDelete.isError &&
                    productDelete.variables === prev.id ? (
                      <p className="text-sm text-red-500">
                        삭제를 하지 못했습니다.
                      </p>
                    ) : null}
                    <div className="flex justify-self-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleEdit(prev.id)}
                        className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                    focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
                        disabled={
                          products.isFetching ||
                          productEdit.submitting ||
                          productDelete.isPending ||
                          productCreateCheck
                        }
                      >
                        수정
                      </button>
                      <button
                        type="button"
                        onClick={() => productDelete.mutate(prev.id)}
                        className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-orange-400 text-white border-orange-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                    enabled:hover:bg-red-500 enabled:hover:border-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
                        disabled={
                          products.isFetching ||
                          productEdit.submitting ||
                          productDelete.isPending ||
                          productCreateCheck
                        }
                      >
                        {productDelete.isPending ? "삭제중..." : "삭제"}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
