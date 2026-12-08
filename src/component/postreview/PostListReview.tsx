import { usePostReview } from "./usePostReview";
import { Link } from "react-router";
import { useState } from "react";
import { usePostDeleteReview } from "./usePostDeleteReview";

export default function PostListReview() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [postId, setPostId] = useState<number | null>(null);

  const { posts } = usePostReview();
  const { postDelete } = usePostDeleteReview(postId);

  const handleDelete = (id: number) => {
    setPostId(id);
    postDelete.mutate(id);
  };

  const postListFiltered =
    posts.data !== undefined
      ? posts.data.filter((prev) =>
          prev.title.toUpperCase().includes(searchKeyword.trim().toUpperCase()),
        )
      : null;
  console.log(posts.isFetching);
  return (
    <div className="border box-border rounded-md p-4">
      <header className="flex justify-between items-center">
        <span className="font-semibold">게시글 목록</span>
        <div>
          <span className="text-sm">
            {posts.data === undefined ? "" : `전체 ${posts.data?.length}개`}
          </span>{" "}
          /{" "}
          <span className="text-sm">
            {postListFiltered !== null
              ? `검색 게시글 개수: ${postListFiltered.length}개`
              : ""}
          </span>
        </div>
      </header>
      <hr />
      <main className="flex flex-col gap-2.5 mb-4">
        <div className="flex justify-between items-center gap-2">
          <input
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            className="flex-1 border box-border rounded-2xl p-2"
            placeholder="게시글 제목 검색"
          />
          <button
            type="button"
            onClick={() => setSearchKeyword("")}
            className="border box-border rounded-2xl px-2 py-1 bg-blue-500 border-blue-600 text-white enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
            disabled={searchKeyword.length === 0}
          >
            초기화
          </button>
        </div>
        {posts.isPending ? (
          <p className="flex flex-1 w-full h-full justify-center items-center text-center">
            게시글을 불러오는중입니다.
          </p>
        ) : posts.isError ? (
          <p className="flex flex-1 w-full h-full justify-center items-center text-center text-red-500">
            게시글을 불러오지 못했습니다.
          </p>
        ) : posts.data.length === 0 ? (
          <p className="flex flex-1 w-full h-full justify-center items-center text-center text-red-500">
            게시글이 없습니다.
          </p>
        ) : postListFiltered === null || postListFiltered.length === 0 ? (
          <p>조건에 맞는 게시글이 없습니다.</p>
        ) : (
          postListFiltered.map((prev) => (
            <div key={prev.id} className="border box-border rounded-md p-2">
              <div className="flex justify-between items-center">
                <Link
                  to={`/post-review/${prev.id}`}
                  className="wrap-anywhere text-[15px] font-semibold no-underline"
                >
                  {prev.title}
                </Link>
                <button
                  type="button"
                  onClick={() => handleDelete(prev.id)}
                  className="px-2 py-1 border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                  focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30 shrink-0 whitespace-nowrap"
                  disabled={postDelete.isPending || posts.isFetching}
                >
                  {postDelete.isPending ? "삭제중..." : "삭제"}
                </button>
              </div>
              {postDelete.isError && prev.id === postId ? (
                <p className="text-sm text-red-500">
                  게시글 삭제에 실패했습니다.
                </p>
              ) : null}
            </div>
          ))
        )}
      </main>
      {!posts.isPending && posts.isFetching ? (
        <p className="text-sm">최신 데이터를 가져오는 중입니다...</p>
      ) : null}
      <button
        type="button"
        onClick={() => posts.refetch()}
        className="px-2 py-1 border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                  focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30 shrink-0 whitespace-nowrap flex justify-self-end"
        disabled={posts.isFetching || postDelete.isPending}
      >
        {posts.isFetching ? "게시글 새로고침중..." : "게시글 새로고침"}
      </button>
    </div>
  );
}
