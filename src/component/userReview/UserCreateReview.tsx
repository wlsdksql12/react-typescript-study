import { useForm } from "react-hook-form";
import {
  userCreateReviewSchema,
  type userCreateReviewData,
} from "./userReview.schema";
import { zodResolver } from "@hookform/resolvers/zod";

export default function UserCreateReview() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      age: null,
      gender: "",
    },
    mode: "onChange",
    resolver: zodResolver(userCreateReviewSchema),
  });

  const onSubmit = (data: userCreateReviewData) => {
    console.log(data);
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit, (error) => {
        console.error(error);
      })}
      className="border box-border rounded-md p-2"
    >
      <header>
        <span className="font-semibold">새 회원 등록</span>
      </header>
      <hr />
      <div className="flex flex-col gap-2.5">
        <div className="flex flex-row justify-between items-center gap-2.5 md:flex-col">
          <div className="flex flex-col w-full">
            <label htmlFor="firstName" className="text-sm">
              이름 (First Name)
            </label>
            <input
              {...register("firstName")}
              id="firstName"
              className="border box-border rounded-md p-1.5"
              placeholder="이름을 입력하세요."
            />
            {errors.firstName ? (
              <p className="text-sm text-red-500">{errors.firstName.message}</p>
            ) : null}
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="lastName" className="text-sm">
              성 (Last Name)
            </label>
            <input
              {...register("lastName")}
              id="lastName"
              className="border box-border rounded-md p-1.5 "
              placeholder="성을 입력하세요."
            />
            {errors.lastName ? (
              <p className="text-sm text-red-500">{errors.lastName.message}</p>
            ) : null}
          </div>
        </div>
        <div className="flex flex-col">
          <label htmlFor="email" className="text-sm">
            이메일
          </label>
          <input
            {...register("email")}
            id="email"
            className="border box-border rounded-md p-1.5"
            placeholder="example@email.com"
          />
          {errors.email ? (
            <p className="text-sm text-red-500">{errors.email.message}</p>
          ) : null}
        </div>
        <div className="flex flex-col">
          <label htmlFor="age" className="text-sm">
            나이
          </label>
          <input
            {...register("age", {
              valueAsNumber: true,

              onChange: (e) => {
                e.target.value = e.target.value.replace(/[^0-9]/g, "");
              },
            })}
            id="age"
            className="border box-border rounded-md p-1.5"
            placeholder="나이을 입력하세요."
          />
          {errors.age && !errors.age.message?.includes("NaN") ? (
            <p className="text-sm text-red-500">{errors.age.message}</p>
          ) : null}
        </div>
        <div>
          <label htmlFor="gender" className="text-sm">
            성별
          </label>
          <div className="flex items-center gap-1.5">
            <label>
              <input
                {...register("gender", {
                  onChange: (e) => {
                    e.target.value = "male";
                  },
                })}
                id="gender"
                type="radio"
              />
              남성
            </label>
            <label>
              <input
                {...register("gender", {
                  onChange: (e) => {
                    e.target.value = "female";
                  },
                })}
                id="gender"
                type="radio"
              />
              여성
            </label>
          </div>
          {errors.gender ? (
            <p className="text-sm text-red-500">{errors.gender.message}</p>
          ) : null}
        </div>
      </div>
      <div className="flex justify-self-end gap-2">
        <button
          type="button"
          className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
        >
          초기화
        </button>
        <button
          type="submit"
          className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
        >
          회원 등록
        </button>
      </div>
    </form>
  );
}
