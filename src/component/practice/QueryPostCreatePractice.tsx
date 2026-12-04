import { useState } from "react";
import type { Post } from "./post.type";
import useCreatePost from "./useCreatePost";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postCreateSchema, type PostCreateFormData } from "./postCreate.schema";

export default function QueryPostCreatePractice() {
  const { postMutation } = useCreatePost();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid, isSubmitting },
  } = useForm<PostCreateFormData>({
    defaultValues: {
      title: "",
      body: "",
    },
    resolver: zodResolver(postCreateSchema),
    mode: "onChange",
  });

  const [newPostId, setNewPostId] = useState(1001);

  const onSubmit = async (data: PostCreateFormData) => {
    const item: Post = {
      userId: 1,
      id: newPostId,
      title: data.title,
      body: data.body,
    };

    try {
      await postMutation.mutateAsync(item);

      reset({ title: "test 확인", body: "" });
      setNewPostId((prev) => prev + 1);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form
      className="border box-border rounded-md p-4 w-full max-w-3xl"
      onSubmit={handleSubmit(onSubmit)}
    >
      <header>
        <span className="font-semibold">TanStack Query 게시글 등록</span>
      </header>
      <hr />
      <div className="flex flex-col gap-2 mb-2.5">
        <label className="text-sm" htmlFor="title">
          제목
        </label>
        <input
          id="title"
          {...register("title")}
          className="p-1"
          placeholder="게시글 제목을 입력하세요."
          readOnly={isSubmitting}
        />
        {errors.title ? (
          <span className="text-sm text-red-500">{errors.title.message}</span>
        ) : null}
        <label className="text-sm" htmlFor="body">
          내용
        </label>
        <textarea
          id="body"
          {...register("body")}
          className="resize-none w-auto h-10 p-1"
          placeholder="게시글 내용을 입력하세요."
          readOnly={isSubmitting}
        />
        {errors.body ? (
          <span className="text-sm text-red-500">{errors.body.message}</span>
        ) : null}
      </div>
      <button
        type="submit"
        className="flex justify-self-end py-2 px-3 rounded-md border-0 box-border enabled:bg-blue-500 enabled:text-white enabled:hover:cursor-pointer"
        disabled={!isValid || isSubmitting}
      >
        {isSubmitting ? "등록중..." : "게시글 등록"}
      </button>
      {postMutation.isSuccess ? (
        <p className="text-green-400">등록에 성공했습니다.</p>
      ) : postMutation.isError ? (
        <p className="text-red-500">등록에 실패했습니다.</p>
      ) : null}
    </form>
  );
}
