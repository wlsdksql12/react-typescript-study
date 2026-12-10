import { useForm } from "react-hook-form";
import {
  productCreateReviewSchema,
  type productCreateReviewData,
} from "./productReview.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import type { UseQueryResult } from "@tanstack/react-query";
import { useState } from "react";
import { useProductCreateReview } from "./useProductCreateReview";

interface ProductCreateReviewProps {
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
  setProductCreateCheck: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function ProductCreateReview({
  products,
  setProductCreateCheck,
}: ProductCreateReviewProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid, isSubmitting, isDirty },
  } = useForm<productCreateReviewData>({
    defaultValues: {
      title: "",
      price: null,
      stock: null,
      category: "",
    },
    mode: "onChange",
    resolver: zodResolver(productCreateReviewSchema),
  });
  const [productId, setProductId] = useState(1001);
  const { productCreate } = useProductCreateReview();

  const onSubmit = async (data: productCreateReviewData) => {
    if (data.price === null || data.stock === null) return;

    const ids = products.data?.products.map((prev) => prev.id) ?? [];
    const maxId = Math.max(...ids);
    const nextId = Math.max(productId, maxId + 1);

    const item = {
      id: nextId,
      title: data.title,
      price: data.price,
      stock: data.stock,
      category: data.category,
    };

    try {
      setProductCreateCheck(true);

      await productCreate.mutateAsync(item);

      reset();
      setProductId(nextId + 1);
    } catch (error) {
      console.error(error);
    } finally {
      setProductCreateCheck(false);
    }
  };

  return (
    <div className="border box-border rounded-md p-4">
      <header>
        <span className="font-semibold">새 상품 등록</span>
      </header>
      <hr />
      <form
        onSubmit={handleSubmit(onSubmit, (error) => console.error(error))}
        className="flex flex-col gap-1.5"
      >
        <label htmlFor="title" className="text-sm w-auto">
          상품명
        </label>
        <input
          {...register("title")}
          id="title"
          className="p-1.5 border box-border rounded-md"
          placeholder="상품명을 입력하세요."
        />
        {errors.title ? (
          <span className="text-red-500 text-sm">{errors.title.message}</span>
        ) : null}
        <div className="flex justify-between gap-2 md:flex-col">
          <div className="flex flex-col flex-1">
            <label htmlFor="price" className="text-sm w-auto">
              판매가격 ($)
            </label>
            <input
              id="price"
              {...register("price", {
                valueAsNumber: true,
                onChange: (e) => {
                  e.target.value = e.target.value.replace(/[^\d.]/g, "");
                },
              })}
              className="p-1.5 border box-border rounded-md"
              placeholder="판매가격을 입력해 주세요."
            />
            {errors.price ? (
              errors.price?.message?.includes("NaN") ? null : (
                <span className="text-red-500 text-sm">
                  {errors.price.message}
                </span>
              )
            ) : null}
          </div>
          <div className="flex flex-col flex-1">
            <label htmlFor="stock" className="text-sm w-auto">
              재고 수량
            </label>
            <input
              id="stock"
              {...register("stock", {
                valueAsNumber: true,
                onChange: (e) => {
                  e.target.value = e.target.value.replace(/[^\d]/g, "");
                },
              })}
              className="p-1.5 border box-border rounded-md"
              placeholder="재고 수량을 입력해 주세요."
            />
            {errors.stock ? (
              errors.stock?.message?.includes("NaN") ? null : (
                <span className="text-red-500 text-sm">
                  {errors.stock.message}
                </span>
              )
            ) : null}
          </div>
        </div>
        <label htmlFor="category" className="text-sm w-auto">
          카테고리
        </label>
        <select
          id="category"
          {...register("category")}
          className="p-1.5 border box-border rounded-md"
        >
          <option value="">카테고리를 선택해주세요.</option>
          <option value="beauty">화장품</option>
          <option value="fragrances">향수</option>
          <option value="furniture">가구</option>
          <option value="groceries">식료품</option>
        </select>
        {errors.category ? (
          <span className="text-red-500 text-sm">
            {errors.category.message}
          </span>
        ) : null}
        <div className="flex justify-end gap-2.5 mt-3">
          <button
            type="button"
            onClick={() => reset()}
            className="px-2 py-1 border box-border rounded-md bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
            disabled={
              isSubmitting ||
              (watch("title").length === 0 &&
                watch("price") === 0 &&
                watch("stock") === 0 &&
                watch("category") === "") ||
              !isDirty
            }
          >
            초기화
          </button>
          <button
            type="submit"
            className="px-2 py-1 border box-border rounded-md bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? "상품 등록중..." : "상품 등록"}
          </button>
        </div>
      </form>
    </div>
  );
}
