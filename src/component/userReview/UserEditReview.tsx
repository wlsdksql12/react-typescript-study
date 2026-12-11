import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  userEditReviewSchema,
  type userEditReviewData,
} from "./userReview.schema";
import { useNavigate, useParams } from "react-router";
import { useUserEditReview } from "./useUserEditReview";

export default function UserEditReview() {
  const { userId } = useParams();
  const { userEdit } = useUserEditReview(Number(userId));
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    defaultValues: {
      editFirstName: "",
      editLastName: "",
      editEmail: "",
      editAge: null,
      editGender: "",
    },
    mode: "onChange",
    resolver: zodResolver(userEditReviewSchema),
  });
  const navigate = useNavigate();

  const handleCancel = () => {
    reset();
    navigate(`/user-review/${Number(userId)}`);
  };

  const onSubmit = async (data: userEditReviewData) => {
    const id = Number(userId);
    console.log(data);
    try {
      await userEdit.mutateAsync({ data, id });

      handleCancel();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (error) => {
        console.error(error);
      })}
      className="border box-border rounded-md p-2 md:h-120"
    >
      <header>
        <span className="font-semibold">새 회원 등록</span>
      </header>
      <hr />
      <div className="flex flex-col gap-2.5 mb-2.5">
        <div className="flex flex-row justify-between items-center gap-2.5 md:flex-col">
          <div className="flex flex-col w-full">
            <label htmlFor="editFirstName" className="text-sm">
              이름 (First Name)
            </label>
            <input
              {...register("editFirstName")}
              id="editFirstName"
              className="border box-border rounded-md p-1.5"
              placeholder="이름을 입력하세요."
            />
            {errors.editFirstName ? (
              <span className="text-sm text-red-500 mt-0.5">
                {errors.editFirstName.message}
              </span>
            ) : null}
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="editLastName" className="text-sm">
              성 (Last Name)
            </label>
            <input
              {...register("editLastName")}
              id="editLastName"
              className="border box-border rounded-md p-1.5 "
              placeholder="성을 입력하세요."
            />
            {errors.editLastName ? (
              <span className="text-sm text-red-500 mt-0.5">
                {errors.editLastName.message}
              </span>
            ) : null}
          </div>
        </div>
        <div className="flex flex-col">
          <label htmlFor="editEmail" className="text-sm">
            이메일
          </label>
          <input
            {...register("editEmail")}
            id="editEmail"
            className="border box-border rounded-md p-1.5"
            placeholder="example@email.com"
          />
          {errors.editEmail ? (
            <span className="text-sm text-red-500 mt-0.5">
              {errors.editEmail.message}
            </span>
          ) : null}
        </div>
        <div className="flex flex-col">
          <label htmlFor="editAge" className="text-sm">
            나이
          </label>
          <input
            {...register("editAge", {
              valueAsNumber: true,

              onChange: (e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, "");
              },
            })}
            id="editAge"
            className="border box-border rounded-md p-1.5"
            placeholder="나이을 입력하세요."
          />
          {errors.editAge && !errors.editAge.message?.includes("NaN") ? (
            <span className="text-sm text-red-500 mt-0.5">
              {errors.editAge.message}
            </span>
          ) : null}
        </div>
        <div>
          <label htmlFor="editGender" className="text-sm">
            성별
          </label>
          <div className="flex items-center gap-1.5">
            <label>
              <input
                {...register("editGender")}
                id="editGender"
                value="male"
                type="radio"
              />
              남성
            </label>
            <label>
              <input
                {...register("editGender")}
                id="editGender"
                value="female"
                type="radio"
              />
              여성
            </label>
          </div>
          {errors.editGender?.message?.includes("null") ? (
            <span className="text-sm text-red-500 mt-0.5">
              성별을 선택해 주세요.
            </span>
          ) : errors.editGender ? (
            <span className="text-sm text-red-500 mt-0.5">
              {errors.editGender.message}
            </span>
          ) : null}
        </div>
      </div>
      <div className="flex justify-self-end gap-2">
        <button
          type="button"
          onClick={() => handleCancel()}
          className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          disabled={isSubmitting}
        >
          취소
        </button>
        <button
          type="submit"
          className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          disabled={!isValid || isSubmitting}
        >
          {isSubmitting ? "저장중..." : "저장"}
        </button>
      </div>
    </form>
  );
}
