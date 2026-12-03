import { useState } from "react";
import { useForm } from "react-hook-form";
import { postCreateSchema, type PostCreateFormData } from "./postCreate.schema";
import { zodResolver } from "@hookform/resolvers/zod";

interface PostCreateFormProps {
  onCreate: (data: { title: string; body: string }) => Promise<boolean>;
}

export default function PostCreateForm({ onCreate }: PostCreateFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid, isSubmitting },
  } = useForm<PostCreateFormData>({
    defaultValues: { title: "", body: "" },
    mode: "onChange",
    resolver: zodResolver(postCreateSchema),
  });
  const [check, setCheck] = useState<boolean | null>(null);

  const onSubmit = async (data: PostCreateFormData) => {
    setCheck(null);
    const result = await onCreate(data);
    setCheck(result);

    if (result === true) {
      reset();
    }
  };

  const handleClear = () => {
    reset();
    setCheck(null);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border box-border rounded-md p-4"
    >
      <h4>새 게시글 관리</h4>
      <div className="flex flex-col gap-2 mb-1.5">
        <label htmlFor="title" className="text-[14px]">
          제목
        </label>
        <input
          id="title"
          {...register("title")}
          className="p-1 rounded-sm border box-border"
          placeholder="게시글 제목을 입력하세요."
          readOnly={isSubmitting}
        />
        {errors.title ? (
          <span className="text-sm text-red-500">{errors.title.message}</span>
        ) : null}
      </div>
      <div className="flex flex-col gap-2 mb-1.5">
        <label htmlFor="body" className="text-[14px]">
          내용
        </label>
        <textarea
          id="body"
          {...register("body")}
          className="p-1 rounded-sm border box-border resize-none h-16"
          placeholder="게시글 내용을 입력하세요."
          readOnly={isSubmitting}
        />
        {errors.body ? (
          <span className="text-sm text-red-500">{errors.body.message}</span>
        ) : null}
      </div>
      <div className="flex justify-self-end items-center gap-1.5">
        <button
          type="button"
          onClick={handleClear}
          className="rounded-sm border"
          disabled={
            (watch("title").length === 0 && watch("body").length === 0) ||
            isSubmitting
          }
        >
          초기화
        </button>
        <button
          type="submit"
          className="rounded-sm border"
          disabled={!isValid || isSubmitting}
        >
          {isSubmitting ? "등록중..." : "게시글 등록"}
        </button>
      </div>
      {check === null ? null : check === false ? (
        <p className="text-sm text-red-500">게시글 등록에 실패했습니다.</p>
      ) : (
        <p className="text-sm text-green-400">게시글 등록에 성공했습니다.</p>
      )}
    </form>
  );
}
