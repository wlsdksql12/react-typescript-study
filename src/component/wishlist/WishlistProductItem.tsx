import { faHeart as solidHeart } from "@fortawesome/free-solid-svg-icons";
import { faHeart as regularHeart } from "@fortawesome/free-regular-svg-icons";
import type { productData } from "./wishlist.schema";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useWishlistStore } from "../../stores/useWishlistStore";
import { memo } from "react";
interface WishlistProductItemProps {
  prev: productData;
}

export const WishlistProductItem = memo(function WishlistProductItem({
  prev,
}: WishlistProductItemProps) {
  const add_Remove_Wishlist = useWishlistStore(
    (state) => state.add_Remove_Wishlist,
  );

  const checkWishlist = useWishlistStore((state) =>
    state.wishlist.includes(prev.id),
  );

  console.log(`${prev.id} 리렌더링`);
  return (
    <div className="flex justify-between items-center py-3 border-t">
      <div className="flex gap-2.5">
        <span>{prev.id}</span>
        <span>{prev.title}</span>
      </div>
      <div className="flex gap-2.5">
        <span>${prev.price.toFixed(2)}</span>
        <button
          className="border-0 bg-transparent enabled:hover: cursor-pointer"
          onClick={() => add_Remove_Wishlist(prev.id)}
        >
          {checkWishlist ? (
            <FontAwesomeIcon
              icon={solidHeart}
              size="lg"
              style={{ color: "rgb(245, 8, 60)" }}
            />
          ) : (
            <FontAwesomeIcon icon={regularHeart} size="lg" />
          )}
        </button>
      </div>
    </div>
  );
});
