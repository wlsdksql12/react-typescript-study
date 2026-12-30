import { useCompareStore } from "../../stores/useCompareStore";
import type { compareProductData } from "./compare.schema";
import { MAX_COMPARE_COUNT } from "./compareConstants";
import { memo } from "react";

interface CompareProductItemProps {
  prev: compareProductData;
}

export const CompareProductItem = memo(function CompareProductItem({
  prev,
}: CompareProductItemProps) {
  const productId = useCompareStore((state) =>
    state.productIds.find((item) => item === prev.id),
  );
  const addRemoveProductIds = useCompareStore(
    (state) => state.addRemoveProductIds,
  );

  const disabled = useCompareStore(
    (state) =>
      !state.productIds.includes(prev.id) &&
      state.productIds.length >= MAX_COMPARE_COUNT,
  );
  return (
    <div className="flex justify-between items-center p-2 border-t ">
      <div className="flex items-center gap-3">
        <span
          className={`${productId !== undefined ? "text-[#006953]" : "text-black"}`}
        >
          {prev.id}
        </span>
        <div className="flex flex-col gap-1.5">
          <span
            className={`font-semibold wrap-anywhere ${productId !== undefined ? "text-[#006953]" : "text-black"}`}
          >
            {prev.title}
          </span>
          <span className="flex flex-row items-center gap-2 text-sm">
            ${prev.price.toFixed(2)}{" "}
            <i className="inline-block bg-black rounded-[100%] h-0.75 w-0.75 "></i>{" "}
            {prev.stock === 0 ? "품절" : `재고 ${prev.stock}개`}
          </span>
        </div>
      </div>
      <div>
        <button
          type="button"
          onClick={() => addRemoveProductIds(prev.id)}
          className={`border box-border rounded-md px-3 py-2 enabled:hover:cursor-pointer font-semibold whitespace-nowrap shrink-0
            ${
              productId !== undefined
                ? "bg-[#E7F6EE] border-[#9ECFBB] text-[#619484] enabled:hover:bg-[#D7F0E3] enabled:hover:border-[#BEDBCF] enabled:hover:text-[#125A44]"
                : "bg-white border-[#C7D5D0] enabled:hover:bg-[#EEF6F2] enabled:hover:border-[#BDD2CC] disabled:opacity-30 disabled:cursor-not-allowed"
            }`}
          disabled={disabled}
        >
          {productId !== undefined ? "선택 해제" : "비교 선택"}
        </button>
      </div>
    </div>
  );
});
