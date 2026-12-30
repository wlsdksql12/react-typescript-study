import type { UseQueryResult } from "@tanstack/react-query";
import type { compareProductsData } from "./compare.schema";
import { MAX_COMPARE_COUNT } from "./compareConstants";
import { useCompareStore } from "../../stores/useCompareStore";
import { useState } from "react";
import CompareTable from "./CompareTable";

interface CompareListProps {
  productIds: number[];
  products: UseQueryResult<compareProductsData, Error>;
}

export default function CompareList({
  productIds,
  products,
}: CompareListProps) {
  const [compareTableOpen, setCompareTableOpen] = useState(false);
  const addRemoveProductIds = useCompareStore(
    (state) => state.addRemoveProductIds,
  );

  const reset = useCompareStore((state) => state.reset);

  const productList = productIds
    .map((id) => products.data?.products.find((product) => product.id === id))
    .filter((product) => product !== undefined);

  const handleReset = () => {
    reset();
    setCompareTableOpen(false);
  };

  return (
    <div
      className={`border box-border rounded-md p-4 ${compareTableOpen ? "h-150" : "h-100"}`}
    >
      <div>
        <div className="flex justify-between items-center">
          <div className="flex gap-2">
            <span className="font-semibold">비교 목록</span>
            <span>
              {productIds.length} / {MAX_COMPARE_COUNT}
            </span>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="border box-border rounded-md bg-white border-[#CEDAD6] px-2 py-1 enabled:hover:cursor-pointer enabled:hover:bg-[#EEF6F2] enabled:hover:border-[#7DA59A]
            enabled:active:translate-y-0.5"
            disabled={productIds.length === 0}
          >
            전체 해제
          </button>
        </div>
        {productIds.length === 0 ? (
          <span className="text-sm">비교할 상품을 선택해 주세요.</span>
        ) : productIds.length === 1 ? (
          <span className="text-sm">1개 더 선택하면 비교할 수 있어요.</span>
        ) : productIds.length === 2 ? (
          <span className="text-sm">1개 더 선택할 수 있어요.</span>
        ) : (
          <span className="text-sm">최대 3개까지 선택할 수 있어요.</span>
        )}
      </div>
      <ul className="pl-0">
        {Array.from({ length: MAX_COMPARE_COUNT }, (_, index) => {
          const id = productIds[index];
          const product = products.data?.products.find(
            (prev) => prev.id === id,
          );

          return (
            <li
              key={index}
              className="flex border box-border rounded-md mt-2 list-none px-3 py-4 min-h-19.5"
            >
              {product !== undefined ? (
                <div className="flex justify-between items-center w-full">
                  <div>
                    <span className="flex items-center text-sm font-semibold gap-1.5">
                      {product.id}
                      <i className="inline-block bg-black rounded-[100%] h-0.75 w-0.75 "></i>
                      {product.title}
                    </span>
                    <span className="text-sm">${product.price.toFixed(2)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => addRemoveProductIds(product.id)}
                    className="border-0 box-border rounded-md bg-transparent p-1 text-[#875332] enabled:hover:bg-[#FFECE0] enabled:hover:cursor-pointer"
                  >
                    해제
                  </button>
                </div>
              ) : (
                <span className="flex flex-1 justify-center items-center">
                  상품을 선택해 주세요.
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => setCompareTableOpen(!compareTableOpen)}
        className="border box-border rounded-md py-2 w-full bg-[#123F45] text-white enabled:hover:cursor-pointer enabled:hover:bg-[#215958] enabled:active:translate-y-0.5
        disabled:opacity-30 disabled:cursor-not-allowed"
        disabled={productIds.length < 2}
      >
        {compareTableOpen ? "비교표 닫기" : "비교표 열기"}
      </button>
      {productIds.length >= 2 && compareTableOpen ? (
        <>
          <hr />
          <CompareTable productList={productList} />
        </>
      ) : (
        false
      )}
    </div>
  );
}
