import { useState } from "react";
import { useProducts } from "./useWishlistProduct";
import { WishlistProductItem } from "./WishlistProductItem";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { faHeart } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function WishlistPractice() {
  const { products } = useProducts();
  const wishlist = useWishlistStore((state) => state.wishlist);
  const [checkMenu, setCheckMenu] = useState(1);

  console.log(
    products.data?.products.filter((prev) =>
      wishlist.find((item) => item === prev.id),
    ),
  );
  return (
    <div className="border box-border rounded-md w-full max-w-3xl p-4">
      <div className="border-b">
        <div className="flex justify-between items-center mb-2.5">
          <span className="font-semibold text-[20px]">
            {checkMenu === 1 ? "상품 목록" : "찜한 상품"}
          </span>
          <span>
            {" "}
            <FontAwesomeIcon
              icon={faHeart}
              size="lg"
              style={{ color: "rgb(245, 8, 60)" }}
            />
            찜 {wishlist.length}개
          </span>
        </div>
        <div className="flex gap-2.5 py-2.5">
          <button
            onClick={() => setCheckMenu(1)}
            className={`border box-border rounded-3xl p-2 enabled:hover:cursor-pointer ${checkMenu === 1 ? "bg-[#13473F] text-white" : "text-black border-[#CDD9D2] bg-white enabled:hover:bg-[#F3F8F6] enabled:hover:border-[#B5C8C3]"}`}
          >
            전체 상품
          </button>
          <button
            onClick={() => setCheckMenu(2)}
            className={`border box-border rounded-3xl p-2 enabled:hover:cursor-pointer ${checkMenu === 2 ? "bg-[#13473F] text-white" : "text-black border-[#CDD9D2] bg-white enabled:hover:bg-[#F3F8F6] enabled:hover:border-[#B5C8C3]"}`}
          >
            찜한 상품
          </button>
        </div>
      </div>

      {products.isPending ? (
        <p className="flex justify-center items-center">
          상품을 불러오는 중입니다.
        </p>
      ) : products.isError ? (
        <div className="flex justify-center items-center flex-col">
          <p className="text-red-500">상품을 불러오지 못했습니다.</p>
          <button
            type="button"
            onClick={() => products.refetch()}
            className="border box-border rounded-md p-2 bg-[#13473F] text-white enabled:hover:cursor-pointer enabled:hover:bg-[#0B5D4E] enabled:active:translate-y-0.5"
          >
            다시 시도
          </button>
        </div>
      ) : products.data.products.length === 0 ? (
        <p className="flex justify-center items-center text-red-500">
          표시할 상품이 없습니다.
        </p>
      ) : checkMenu === 1 ? (
        products.data.products.map((prev) => (
          <WishlistProductItem key={prev.id} prev={prev} />
        ))
      ) : wishlist.length === 0 ? (
        <p className="flex justify-center items-center">
          찜한 상품이 없습니다.
        </p>
      ) : (
        products.data?.products
          .filter((prev) => wishlist.find((item) => item === prev.id))
          .map((prev) => <WishlistProductItem key={prev.id} prev={prev} />)
      )}
    </div>
  );
}
