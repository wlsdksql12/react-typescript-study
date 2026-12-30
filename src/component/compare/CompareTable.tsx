import type { compareProductData } from "./compare.schema";

interface CompareTableProps {
  productList: compareProductData[] | undefined;
}

export default function CompareTable({ productList }: CompareTableProps) {
  console.log(productList);
  return (
    <div className="p-4">
      <span className="text-[18px] font-semibold border-0 box-border mb-2.5">
        상품 비교표
      </span>
      <div className="flex justify-between items-center ">
        <div className="flex flex-col flex-1 text-center">
          <span className="bg-[#F0F6F3] text-[#1D7A67] p-1">항목</span>
          <span className="text-[12px] h-14">상품명</span>
          <span className="text-sm">가격</span>
          <span className="text-sm">재고</span>
        </div>
        {productList?.map((prev) => (
          <div key={prev.id} className="flex flex-col flex-1 text-center">
            <span className="bg-[#F0F6F3] text-[#1D7A67] p-1">{prev.id}번</span>
            <span className="text-[12px] h-14">{prev.title}</span>
            <span className="text-sm">${prev.price}</span>
            <span className="text-sm">
              {prev.stock === 0 ? "품절" : `${prev.stock}개`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
