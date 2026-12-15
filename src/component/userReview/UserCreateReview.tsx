import { useForm } from "react-hook-form";
import {
  userCreateReviewSchema,
  type userCreateReviewData,
  type userListReviewData,
} from "./userReview.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import { useUserCreateReview } from "./useUserCreateReview";

interface UserCreateReviewProps {
  users: UseQueryResult<userListReviewData, Error>;
}

export default function UserCreateReview({ users }: UserCreateReviewProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid, isSubmitting, isDirty },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      age: 0,
      gender: "",
    },
    mode: "onChange",
    resolver: zodResolver(userCreateReviewSchema),
  });
  const { userCreate } = useUserCreateReview();
  const [userId, setUserId] = useState(1001);

  const handleReset = () => {
    reset();
    userCreate.reset();
  };

  const onSubmit = async (data: userCreateReviewData) => {
    const ids = users.data?.users.map((prev) => prev.id) ?? [];
    const maxId = Math.max(...ids);
    console.log(maxId);
    const nextId = Math.max(userId, maxId + 1);

    const item = {
      id: nextId,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      age: data.age,
      gender: data.gender,
    };

    try {
      await userCreate.mutateAsync(item);

      reset();
      setUserId(nextId + 1);
    } catch (error) {
      console.error(error);
    }
  };

  const isEmailDup = users.data?.users.some(
    (prev) =>
      prev.email.trim().toLowerCase() === watch("email").trim().toLowerCase(),
  );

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
              <span className="text-sm text-red-500 mt-0.5">
                {errors.firstName.message}
              </span>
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
              <span className="text-sm text-red-500 mt-0.5">
                {errors.lastName.message}
              </span>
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
            <span className="text-sm text-red-500 mt-0.5">
              {errors.email.message}
            </span>
          ) : isEmailDup ? (
            <span className="text-sm text-red-500 mt-0.5">
              이미 등록된 이메일입니다.
            </span>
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
            <span className="text-sm text-red-500 mt-0.5">
              {errors.age.message}
            </span>
          ) : null}
        </div>
        <div>
          <label htmlFor="gender" className="text-sm">
            성별
          </label>
          <div className="flex items-center gap-1.5">
            <label>
              <input
                {...register("gender")}
                id="gender"
                value="male"
                type="radio"
              />
              남성
            </label>
            <label>
              <input
                {...register("gender")}
                id="gender"
                value="female"
                type="radio"
              />
              여성
            </label>
          </div>
          {errors.gender?.message?.includes("null") ? (
            <span className="text-sm text-red-500 mt-0.5">
              성별을 선택해 주세요.
            </span>
          ) : errors.gender ? (
            <span className="text-sm text-red-500 mt-0.5">
              {errors.gender.message}
            </span>
          ) : null}
        </div>
      </div>
      {userCreate.isError ? (
        <p className="text-sm text-red-500">회원 등록에 실패했습니다.</p>
      ) : userCreate.isSuccess ? (
        <p className="text-sm text-green-500">회원 등록에 성공했습니다.</p>
      ) : null}
      <div className="flex justify-self-end gap-2">
        <button
          type="button"
          onClick={handleReset}
          className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          disabled={isSubmitting || !isDirty}
        >
          초기화
        </button>
        <button
          type="submit"
          className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          disabled={!isValid || isSubmitting || isEmailDup}
        >
          {isSubmitting ? "회원 등록중..." : "회원 등록"}
        </button>
      </div>
    </form>
  );
}
