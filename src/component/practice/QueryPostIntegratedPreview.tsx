import { useEffect } from "react";
import { useIntegratedPostDetail } from "./useIntegratedPostDetail";
import { useIntegratedUpdatePost } from "./useIntegratedUpdatePost";

interface QueryPostIntegratedPrevieProps {
  postId: number;
}

export default function QueryPostIntegratedPrevie({
  postId,
}: QueryPostIntegratedPrevieProps) {
  const { post } = useIntegratedPostDetail(postId);
  const { edit, setEdit, mutation } = useIntegratedUpdatePost(postId);

  useEffect(() => {
    setEdit({ check: false, title: "" });
  }, [post.data?.id]);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (post.data === undefined) return;

    mutation.mutate({ id: post.data.id, title: edit.title.trim() });
  };

  return (
    <div className="border box-border rounded-md p-2 flex flex-col">
      <header>
        <span className="font-semibold">상세 미리보기</span>
      </header>
      <hr className="w-full" />

      {postId === 0 ? (
        <p className="flex flex-1 box-border justify-center items-center">
          게시글을 선택해 주세요.
        </p>
      ) : post.isPending ? (
        <p className="flex flex-1 box-border justify-center items-center">
          게시글을 불러오는 중입니다.
        </p>
      ) : post.isError ? (
        <>
          <p className="flex flex-1 box-border justify-center items-center">
            게시글을 불러오지 못했습니다.
          </p>
          <button
            type="button"
            onClick={() => post.refetch()}
            className="px-2 py-1 rounded-md border box-border enabled:hover:cursor-pointer whitespace-nowrap shrink-0 duration-300 enabled:hover:-translate-y-0.5
          focus-visible:outline-2 focus-visible:outline-offset-2"
            disabled={post.isFetching}
          >
            {post.isFetching ? "새로고침 중..." : "다시 조회"}
          </button>
        </>
      ) : edit.check ? (
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-1.5 mt-2.5 w-full h-full"
        >
          <label htmlFor="title" className="text-sm">
            수정할 제목
          </label>
          <input
            id="title"
            value={edit.title}
            onChange={(e) =>
              setEdit((prev) => ({ ...prev, title: e.target.value }))
            }
            className="p-1 rounded-md border box-border"
            placeholder="수정할 제목을 입력해주세요."
          />
          <div className="flex justify-end gap-2 mt-2.5">
            <button
              type="button"
              onClick={() => setEdit({ check: false, title: "" })}
              className="px-2 py-1 border box-border rounded-md enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-0.5
              focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-2 py-1 border box-border rounded-md enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-0.5
              focus-visible:outline-2 focus-visible:outline-offset-2"
              disabled={edit.title.trim().length === 0 || mutation.isPending}
            >
              {mutation.isPending ? "저장중..." : "저장"}
            </button>
          </div>
          {mutation.isError ? (
            <p className="flex flex-1 justify-center items-center text-red-500">
              게시글 수정을 실패했습니다.
            </p>
          ) : null}
        </form>
      ) : (
        <div className="flex flex-col gap-2 p-2">
          <div className="flex justify-between">
            <span className="text-[12px]">ID: {post.data.id}</span>
            <button
              type="button"
              onClick={() => setEdit((prev) => ({ ...prev, check: true }))}
              className="py-1 px-2 rounded-[14px] border box-border enabled:hover:cursor-pointer whitespace-nowrap shrink-0 duration-300 enabled:hover:-translate-y-0.5
              focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              수정
            </button>
          </div>
          <span>{post.data.title}</span>
          <p>{post.data.body}</p>
          <button
            type="button"
            onClick={() => post.refetch()}
            className="px-2 py-1 rounded-md border box-border enabled:hover:cursor-pointer whitespace-nowrap shrink-0 duration-300 enabled:hover:-translate-y-0.5
          focus-visible:outline-2 focus-visible:outline-offset-2"
            disabled={post.isFetching}
          >
            {post.isFetching ? "새로고침 중..." : "다시 조회"}
          </button>
        </div>
      )}
    </div>
  );
}
