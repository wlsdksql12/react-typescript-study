import usePostQuery from "./usePostQuery";
import useUpdatePost from "./useUpdatePost";
import useDeletePost from "./useDeletePost";
import { useForm } from "react-hook-form";
import { postEditSchema, type PostEditFormData } from "./postEdit.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";

export default function QueryPostListPractice() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isValid, isDirty, isSubmitting },
  } = useForm<PostEditFormData>({
    defaultValues: {
      title: "",
      id: null,
    },
    mode: "onChange",
    resolver: zodResolver(postEditSchema),
  });
  const [titleTrim, setTitleTrim] = useState("");

  const { post } = usePostQuery();
  const { patchMutation } = useUpdatePost();
  const { delMutation } = useDeletePost();

  const handleEdit = (title: string, id: number) => {
    patchMutation.reset();
    setTitleTrim(title.trim());

    reset({ id: id, title: title });
  };

  const handleEditCancel = () => {
    reset({ id: null, title: "" });
  };

  const handleEditSave = async (data: PostEditFormData) => {
    if (data.id === null || data.title === titleTrim) return;

    try {
      await patchMutation.mutateAsync({ title: data.title, id: data.id });

      reset({ title: "", id: null });
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = (id: number) => {
    delMutation.mutate(id);
  };

  return (
    <>
      <div className="border box-border rounded-md w-full max-w-3xl p-4">
        <header className="flex justify-between items-center ">
          <span className="font-semibold">TanStack Query 게시글 목록</span>
          {post.data === undefined ? null : (
            <span className="text-sm">총 {post.data.length}개</span>
          )}
        </header>
        <hr />
        {post.isPending ? (
          <p>게시글을 불러오는중입니다.</p>
        ) : post.isError ? (
          <p className="text-red-500">게시글을 불러오지 못했습니다.</p>
        ) : post.data.length === 0 ? (
          <p>게시글이 없습니다.</p>
        ) : (
          post.data.map((prev) => (
            <div key={prev.id} className="border box-border rounded-md mb-2.5">
              {watch("id") === prev.id ? (
                <form onSubmit={handleSubmit(handleEditSave)} className="p-2">
                  <div className="flex flex-col gap-1.5 mb-2 flex-1 min-w-0">
                    <label htmlFor="newBody" className="text-[12px]">
                      게시글 제목
                    </label>
                    <input
                      id="newBody"
                      {...register("title")}
                      placeholder="수정할 제목을 입력해 주세요."
                      className="p-1.5 rounded-lg border box-border"
                      readOnly={isSubmitting}
                    />
                    {errors.title ? (
                      <span className="text-sm text-red-500">
                        {errors.title.message}
                      </span>
                    ) : null}
                  </div>
                  <div className="flex justify-self-end gap-1.5">
                    <button
                      type="button"
                      onClick={handleEditCancel}
                      className="w-12 h-auto rounded-[15px] whitespace-nowrap border box-border p-1 enabled:hover:cursor-pointer"
                      disabled={isSubmitting || delMutation.isPending}
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="w-12 h-auto rounded-[15px] whitespace-nowrap border box-border p-1 enabled:hover:cursor-pointer"
                      disabled={
                        !isValid ||
                        isSubmitting ||
                        !isDirty ||
                        delMutation.isPending ||
                        watch("title").trim() === titleTrim
                      }
                    >
                      저장
                    </button>
                  </div>
                  {patchMutation.isError ? (
                    <p className="text-red-500">게시글 수정에 실패했습니다.</p>
                  ) : null}
                </form>
              ) : (
                <>
                  <div className="flex justify-between items-center p-2">
                    <span className="font-semibold">{prev.title}</span>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleEdit(prev.title, prev.id)}
                        className="w-12 h-auto rounded-[15px] whitespace-nowrap border box-border p-1 enabled:hover:cursor-pointer"
                        disabled={
                          patchMutation.isPending ||
                          delMutation.isPending ||
                          isSubmitting
                        }
                      >
                        수정
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(prev.id)}
                        className="w-12 h-auto rounded-[15px] whitespace-nowrap border box-border p-1 enabled:hover:cursor-pointer"
                        disabled={
                          patchMutation.isPending ||
                          delMutation.isPending ||
                          isSubmitting
                        }
                      >
                        삭제
                      </button>
                    </div>
                  </div>
                  <p className="wrap-anywhere p-2">{prev.body}</p>
                  {delMutation.isError && prev.id === delMutation.variables ? (
                    <p className="text-red-500 p-2">
                      게시글 삭제에 실패했습니다.
                    </p>
                  ) : null}
                </>
              )}
            </div>
          ))
        )}
        {post.isFetching && !post.isPending ? (
          <p className="text-sm">최신 데이터를 확인중입니다.</p>
        ) : null}
      </div>
    </>
  );
}
