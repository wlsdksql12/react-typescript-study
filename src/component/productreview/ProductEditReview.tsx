import { useForm } from "react-hook-form";
import {
  productEditReviewSchema,
  type productEditReviewData,
} from "./productReview.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useProductPatchReview } from "./useProductPatchReview";

interface ProductEditReviewProps {
  id: number;
  setProductEdit: React.Dispatch<
    React.SetStateAction<{
      id: number;
      checkEdit: boolean;
      submitting: boolean;
    }>
  >;
  price: number;
  stock: number;
  productCreateCheck: boolean;
}

export default function ProductEditReview({
  id,
  setProductEdit,
  price,
  stock,
  productCreateCheck,
}: ProductEditReviewProps) {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isValid, isSubmitting, isDirty },
  } = useForm<productEditReviewData>({
    defaultValues: { price: price, stock: stock },
    mode: "onChange",
    resolver: zodResolver(productEditReviewSchema),
  });

  const { productPatch } = useProductPatchReview();

  const handleEditCancel = () => {
    setProductEdit((prev) => ({ ...prev, id: 0, checkEdit: false }));

    reset();
  };

  const onSubmit = async (data: productEditReviewData) => {
    try {
      setProductEdit((prev) => ({ ...prev, submitting: true }));

      await productPatch.mutateAsync({
        data,
        id: id,
      });

      handleEditCancel();
    } catch (error) {
      console.error(error);
    } finally {
      setProductEdit((prev) => ({ ...prev, submitting: false }));
    }
  };
  console.log(isDirty);
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <hr />
      <div className="flex gap-2">
        <div className="flex flex-col flex-1">
          <label htmlFor="editPrice" className="text-sm">
            가격
          </label>
          <input
            {...register("price", {
              valueAsNumber: true,
              onChange: (e) => {
                e.target.value = e.target.value.replace(/[^\d.]/g, "");
              },
            })}
            id="editPrice"
            className="p-1 border box-border rounded-md"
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
          <label htmlFor="editStock" className="text-sm">
            재고
          </label>
          <input
            {...register("stock", {
              valueAsNumber: true,
              onChange: (e) => {
                e.target.value = e.target.value.replace(/[^\d]/g, "");
              },
            })}
            id="editStock"
            className="p-1 border box-border rounded-md"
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
      {productPatch.isError ? (
        <p className="text-sm text-red-500">상품 수정을 실패했습니다.</p>
      ) : null}
      <div className="flex justify-self-end mt-4 gap-1.5">
        <button
          type="button"
          onClick={handleEditCancel}
          className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                  focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          disabled={isSubmitting || productCreateCheck}
        >
          취소
        </button>
        <button
          type="submit"
          className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-blue-500 text-white border-blue-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                  focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          disabled={!isValid || isSubmitting || !isDirty || productCreateCheck}
        >
          {isSubmitting ? "저장중..." : "저장"}
        </button>
      </div>
    </form>
  );
}
