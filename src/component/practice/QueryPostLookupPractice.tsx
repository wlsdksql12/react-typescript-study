import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { isPost } from "./postGuards";

export default function QueryPostLookupPractice() {
  const [id, setId] = useState({
    postId: "",
    selectId: "",
  });
  const [state, setState] = useState(false);
  const post = useQuery({
    queryKey: ["posts", id.selectId],
    staleTime: 120_000,
    gcTime: 180_000,
    // refetchOnWindowFocus: false,
    // retry: false,
    enabled: state,
    queryFn: async ({ signal }) => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id.selectId}`,
        { signal },
      );

      if (!response.ok) {
        throw new Error("HTTP 요청 실패");
      }

      const result: unknown = await response.json();

      if (!isPost(result)) {
        throw new Error("데이터 타입 검증 실패");
      }

      return result;
    },
  });

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setId((prev) => ({ ...prev, selectId: prev.postId }));
    setState(true);
  };
  console.log(post.data);
  return (
    <div className="border box-border rounded-md p-4 w-full max-w-3xl">
      <header>
        <h4>게시글 ID로 조회하기</h4>
      </header>
      <label className="text-sm" htmlFor="id">
        게시글 ID (1~100)
      </label>
      <form onSubmit={handleSubmit} className="flex w-full gap-2 mt-1">
        <input
          id="id"
          value={id.postId}
          onChange={(e) =>
            setId((prev) => ({
              ...prev,
              postId: e.target.value.replace(/[^0-9]/g, ""),
            }))
          }
          className="p-2 border box-border rounded-[14px] flex-1"
          placeholder="ID 입력"
        />
        <button
          type="submit"
          //   onClick={() => setState(true)}
          className="border box-border rounded-[18px] px-3 py-2 enabled:hover:cursor-pointer"
          disabled={
            id.postId.trim().length === 0 ||
            Number(id.postId.trim()) < 1 ||
            Number(id.postId.trim()) > 100
          }
        >
          조회
        </button>
      </form>
      <hr />

      {state === false ? (
        <p className="text-center">
          조회할 게시글 ID를 입력하고 조회 버튼을 눌러 주세요.
        </p>
      ) : post.isPending ? (
        <p className="text-center">게시글을 불러오는 중입니다.</p>
      ) : post.isError ? (
        <p className="text-center text-red-500">
          게시글을 불러오지 못했습니다.
        </p>
      ) : (
        <>
          <div className="border box-border rounded-md mb-2">
            <div className="flex justify-between p-2">
              <span className="min-w-0 wrap-anywhere font-semibold">
                {post.data.title}
              </span>
              <span className="shrink-0 whitespace-nowrap text-sm">
                ID: {post.data.id}
              </span>
            </div>
            <p className="p-2 wrap-anywhere">{post.data.body}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              post.refetch();
            }}
            className="flex justify-self-end px-3 py-2 rounded-md border box-border enabled:hover:cursor-pointer"
            disabled={post.isFetching}
          >
            {post.isFetching ? "새로고침 중..." : "다시 조회"}
          </button>
        </>
      )}
    </div>
  );
}
