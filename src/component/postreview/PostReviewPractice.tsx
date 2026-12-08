import { useState } from "react";
import { useForm } from "react-hook-form";
import { Outlet } from "react-router";
import { usePostCreateReview } from "./usePostCreateReview";
import { zodResolver } from "@hookform/resolvers/zod";
import { postReviewSchema, type postReviewData } from "./postReview.schema";
import { useQueryClient } from "@tanstack/react-query";

export default function PostReviewPractice() {
  const queryClient = useQueryClient();
  const [postId, setPostId] = useState(1001);
  const { postCreate } = usePostCreateReview();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid, isSubmitting },
  } = useForm({
    defaultValues: {
      userId: 1,
      id: postId,
      title: "",
      body: "",
    },
    mode: "onChange",
    resolver: zodResolver(postReviewSchema),
  });

  const onSubmit = async (data: postReviewData) => {
    const Data =
      queryClient.getQueryData<postReviewData[]>(["postsReview"]) ?? [];
    console.log(Data);
    const maxid = Data.map((prev) => prev.id);

    const nextId = Math.max(postId, Math.max(...maxid) + 1);
    // setPostId((prev) => {
    //   console.log(Math.max(prev, Math.max(...maxid) + 1));
    //   return Math.max(prev, Math.max(...maxid) + 1);
    // });

    const item = {
      userId: 1,
      id: nextId,
      title: data.title,
      body: data.body,
    };

    try {
      await postCreate.mutateAsync(item);

      reset();
      setPostId((prev) => prev + 1);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="border box-border rounded-md w-full max-w-5xl p-4">
      <header>
        <span className="font-semibold">게시글 관리</span>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-[400px_minmax(0,1fr)] gap-2.5">
        <div className="border box-border rounded-md w-full max-w-5xl p-4">
          <header>
            <span className="font-semibold">새 게시글 등록</span>
          </header>
          <hr />
          <form
            onSubmit={handleSubmit(onSubmit, (error) => {
              console.log(error);
            })}
          >
            <div className="flex flex-col">
              <label htmlFor="title">제목</label>
              <input
                {...register("title")}
                id="title"
                className="p-2 rounded-2xl border box-border"
                placeholder="제목을 입력하세요."
                readOnly={isSubmitting}
              />
              {errors.title ? (
                <span className="text-sm text-red-500">
                  {errors.title.message}
                </span>
              ) : null}
              <label htmlFor="body">본문</label>
              <textarea
                {...register("body")}
                id="body"
                className="resize-none p-2 border box-border rounded-md h-24"
                placeholder="본문을 입력하세요."
                readOnly={isSubmitting}
              />
              {errors.body ? (
                <span className="text-sm text-red-500">
                  {errors.body.message}
                </span>
              ) : null}
            </div>
            <div className="flex gap-1.5 mt-3.5 justify-self-end items-center">
              <button
                type="button"
                onClick={() => reset()}
                className="px-2 py-1 border box-border rounded-2xl text-white bg-blue-500 border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#F0F0F0] disabled:text-[#000000] disabled:opacity-30"
                disabled={
                  isSubmitting ||
                  (watch("title").trim().length === 0 &&
                    watch("body").trim().length === 0)
                }
              >
                초기화
              </button>
              <button
                type="submit"
                className="px-2 py-1 border box-border rounded-2xl text-white bg-blue-500 border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#F0F0F0] disabled:text-[#000000] disabled:opacity-30"
                disabled={!isValid || isSubmitting}
              >
                {isSubmitting ? "등록중..." : "등록"}
              </button>
            </div>
            {postCreate.isError ? (
              <p className="text-sm text-red-500">
                게시글 등록에 실패했습니다.
              </p>
            ) : postCreate.isSuccess ? (
              <p className="text-sm text-green-500">
                게시글 등록에 성공했습니다.
              </p>
            ) : null}
          </form>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
