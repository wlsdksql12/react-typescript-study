import { useForm } from "react-hook-form";
import PostCreateReview from "./PostCreateReview";
import PostListReview from "./PostListReview";
import { Outlet } from "react-router";

export default function PostReviewPractice() {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      body: "",
    },
  });
  return (
    <div className="border box-border rounded-md w-full max-w-5xl p-4">
      <header>
        <span className="font-semibold">게시글 관리</span>
      </header>
      <main className="grid grid-cols-1 md:grid-cols-[400px_minmax(0,1fr)] gap-2.5">
        {/* <PostCreateReview /> */}
        <div className="border box-border rounded-md w-full max-w-5xl p-4">
          <header>
            <span className="font-semibold">새 게시글 등록</span>
          </header>
          <hr />
          <form>
            <div className="flex flex-col">
              <label htmlFor="title">제목</label>
              <input
                {...register("title")}
                id="title"
                className="p-2 rounded-2xl border box-border"
                placeholder="제목을 입력하세요."
              />
              <label htmlFor="body">본문</label>
              <textarea
                {...register("body")}
                id="body"
                className="resize-none p-2 border box-border rounded-md h-24"
                placeholder="본문을 입력하세요."
              />
            </div>
            <div className="flex gap-1.5 mt-3.5 justify-self-end items-center">
              <button
                type="button"
                onClick={() => reset()}
                className="px-2 py-1 border box-border rounded-2xl text-white bg-blue-500 border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#F0F0F0] disabled:text-[#000000] disabled:opacity-30"
              >
                초기화
              </button>
              <button
                type="submit"
                className="px-2 py-1 border box-border rounded-2xl text-white bg-blue-500 border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#F0F0F0] disabled:text-[#000000] disabled:opacity-30"
              >
                등록
              </button>
            </div>
          </form>
        </div>
        <Outlet />
        {/* <PostListReview /> */}
      </main>
    </div>
  );
}
