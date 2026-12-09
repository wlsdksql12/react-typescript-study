import { useForm } from "react-hook-form";
import {
  productEditReviewSchema,
  type productEditReviewData,
  type productSearchReviewData,
} from "./productReview.schema";
import type { UseQueryResult } from "@tanstack/react-query";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useProductPatchReview } from "./useProductPatchReview";

interface ProductListReviewProps {
  products: UseQueryResult<
    {
      products: {
        id: number;
        title: string;
        category: string;
        price: number;
        stock: number;
      }[];
      total: number;
      skip: number;
      limit: number;
    },
    Error
  >;
}

export default function ProductListReview({
  products,
}: ProductListReviewProps) {
  const {
    register: searchRegister,
    reset: searchReset,
    watch: searchWatch,
  } = useForm<productSearchReviewData>({
    defaultValues: { productName: "", productCheck: false, category: "" },
  });

  const {
    register: editRegister,
    reset: editReset,
    handleSubmit: editHandleSubmit,
    formState: { errors: editErrors },
  } = useForm<productEditReviewData>({
    defaultValues: { price: 0, stock: 0 },
    mode: "onChange",
    resolver: zodResolver(productEditReviewSchema),
  });

  const productsFiltered = products.data?.products.filter((prev) => {
    const searchKeyword = prev.title
      .toUpperCase()
      .includes(searchWatch("productName").trim().toUpperCase());

    const selectCategory =
      searchWatch("category") === ""
        ? prev.category !== searchWatch("category")
        : prev.category === searchWatch("category");

    const productCheckStock = searchWatch("productCheck")
      ? prev.stock > 0
      : prev.stock >= 0;

    return searchKeyword && selectCategory && productCheckStock;
  });

  const [productEdit, setProductEdit] = useState({
    id: 0,
    checkEdit: false,
  });

  const { productPatch } = useProductPatchReview();

  const handleEdit = (id: number) => {
    setProductEdit({ id: id, checkEdit: true });
  };

  const handleEditCancel = () => {
    setProductEdit({ id: 0, checkEdit: false });

    editReset();
  };

  const onSubmit = async (data: productEditReviewData) => {
    console.log(data, productEdit);

    try {
      await productPatch.mutateAsync({
        data,
        id: productEdit.id,
      });

      handleEditCancel();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="border box-border rounded-md p-4 w-full">
      <header className="flex justify-between">
        <span className="font-semibold">상품 목록</span>
        <span>
          검색결과 {productsFiltered?.length}개 /{" "}
          {products.data?.products.length}개
        </span>
      </header>
      <input
        {...searchRegister("productName")}
        className="p-1.5 border box-border rounded-md w-full mt-3"
        placeholder="상품명 검색"
      />
      <div className="flex gap-2.5 my-3 ">
        <select
          {...searchRegister("category")}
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
          onClick={() => searchReset()}
          className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
        >
          검색 초기화
        </button>
      </div>
      <div className="flex justify-between items-center">
        <label htmlFor="productCheck" className="">
          <input
            type="checkbox"
            id="productCheck"
            {...searchRegister("productCheck")}
          />
          재고가 있는 상품만 보기
        </label>
        <button
          type="button"
          onClick={() => products.refetch()}
          className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          disabled={products.isFetching}
        >
          {products.isFetching ? "새로고침중..." : "서버 새로고침"}
        </button>
      </div>
      <hr />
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
                <form onSubmit={editHandleSubmit(onSubmit)}>
                  <hr />
                  <div className="flex gap-2">
                    <div className="flex flex-col flex-1">
                      <label htmlFor="editPrice" className="text-sm">
                        가격
                      </label>
                      <input
                        {...editRegister("price", {
                          valueAsNumber: true,
                          onChange: (e) => {
                            e.target.value = e.target.value.replace(
                              /[^\d.]/g,
                              "",
                            );
                          },
                        })}
                        id="editPrice"
                        className="p-1 border box-border rounded-md"
                      />
                      {editErrors.price ? (
                        editErrors.price?.message?.includes("NaN") ? null : (
                          <span className="text-red-500 text-sm">
                            {editErrors.price.message}
                          </span>
                        )
                      ) : null}
                    </div>
                    <div className="flex flex-col flex-1">
                      <label htmlFor="editStock" className="text-sm">
                        재고
                      </label>
                      <input
                        {...editRegister("stock", {
                          valueAsNumber: true,
                          onChange: (e) => {
                            e.target.value = e.target.value.replace(
                              /[^\d.]/g,
                              "",
                            );
                          },
                        })}
                        id="editStock"
                        className="p-1 border box-border rounded-md"
                      />
                      {editErrors.stock ? (
                        editErrors.stock?.message?.includes("NaN") ? null : (
                          <span className="text-red-500 text-sm">
                            {editErrors.stock.message}
                          </span>
                        )
                      ) : null}
                    </div>
                  </div>
                  <div className="flex justify-self-end mt-4 gap-1.5">
                    <button
                      type="button"
                      onClick={handleEditCancel}
                      className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                  focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                  focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
                    >
                      저장
                    </button>
                  </div>
                </form>
              ) : (
                <div className="flex justify-self-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleEdit(prev.id)}
                    className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                    focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
                  >
                    수정
                  </button>
                  <button
                    type="button"
                    className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-orange-400 text-white border-orange-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                    enabled:hover:bg-red-500 enabled:hover:border-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
                  >
                    삭제
                  </button>
                </div>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
