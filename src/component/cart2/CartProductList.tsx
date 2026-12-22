import type { cartProductData } from "./cartProduct.schema";

interface CartProductListProp {
  prev: cartProductData;
}

export default function CartProductList({ prev }: CartProductListProp) {
  return (
    <div className="py-4 flex justify-between items-center border-b">
      <div>
        <span className="wrap-anywhere">
          {prev.id} {prev.title}
        </span>
      </div>
      <div className="whitespace-nowrap shrink-0">
        <span>${prev.price.toFixed(2)} </span>
        <span
          className={`px-2 py-1 border-0 box-border rounded-md ${prev.stock <= 0 ? "bg-[#FFEDE0] text-[#923914]" : "bg-[#E5F5EC] text-[#22563F]"}
          `}
        >
          {prev.stock <= 0 ? "품절" : `재고 ${prev.stock}개`}
        </span>
      </div>
    </div>
  );
}
