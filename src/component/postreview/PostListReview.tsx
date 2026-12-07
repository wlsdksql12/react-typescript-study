import { useForm } from "react-hook-form";
import { usePostReview } from "./usePostReview";
import { Link } from "react-router";

export default function PostListReview() {
  const { register } = useForm({
    defaultValues: {
      search: "",
    },
  });

  const { posts } = usePostReview();

  return (
    <div className="border box-border rounded-md p-4">
      <header className="flex justify-between items-center">
        <span className="font-semibold">게시글 목록</span>
        <span className="text-sm">
          {posts.data === undefined ? "" : `전체 ${posts.data?.length}개`}
        </span>
      </header>
      <hr />
      <main className="flex flex-col gap-2.5">
        <div className="flex justify-between items-center gap-2">
          <input
            {...register("search")}
            className="flex-1 border box-border rounded-2xl p-2"
            placeholder="게시글 제목 검색"
          />
          <button
            type="button"
            className="border box-border rounded-2xl px-2 py-1"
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
        ) : posts.data === null ? (
          <p className="flex flex-1 w-full h-full justify-center items-center text-center text-red-500">
            게시글이 없습니다.
          </p>
        ) : (
          posts.data.map((prev) => (
            <div key={prev.id} className="border box-border rounded-md p-2">
              <div className="flex justify-between">
                <Link
                  to={`/post-review/${prev.id}`}
                  className="wrap-anywhere text-[15px] font-semibold"
                >
                  {prev.title}
                </Link>
                <span className="text-sm shrink-0 whitespace-nowrap">
                  ID: {prev.id}
                </span>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
}
