import { Link, useParams } from "react-router";
import { usePostDetailReview } from "./usePostDetailReview";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function PostDetailReview() {
  const { postId } = useParams();
  const { post } = usePostDetailReview(Number(postId));
  const postData = post.data;
  console.log(postId);
  console.log(post.data);
  return (
    <div className="border box-border rounded-md p-4 flex flex-col">
      {post.isPending ? (
        <p className="flex flex-1 w-full h-full justify-center items-center text-center">
          게시글을 불러오는 중입니다.
        </p>
      ) : post.isError ? (
        <>
          <p className="flex flex-1 w-full h-full justify-center items-center text-center text-red-500">
            게시글을 불러오지 못했습니다.
          </p>
          <Link
            to="/post-review"
            type="button"
            className="px-2 py-1 no-underline text-center border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible: outline-2 focus-visible: outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
            목록으로
          </Link>
        </>
      ) : postData === undefined ? (
        <>
          <p className="flex flex-1 w-full h-full justify-center items-center text-center text-red-500">
            알수없는 이유로 게시글을 불러오지 못했습니다.
          </p>
          <Link
            to="/post-review"
            type="button"
            className="px-2 py-1 no-underline text-center border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible: outline-2 focus-visible: outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          >
            <FontAwesomeIcon icon={faChevronLeft} />
            목록으로
          </Link>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-2">
            <span className="text-[15px] wrap-anywhere font-semibold">
              {postData?.title}
            </span>
            <span className="text-sm shrink-0 whitespace-nowrap">
              ID: {postData?.id}
            </span>
            <p className="wrap-anywhere">{postData?.body}</p>
          </div>
          <div className="flex justify-between">
            <Link
              to="/post-review"
              type="button"
              className="px-2 py-1 no-underline border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible: outline-2 focus-visible: outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
              목록으로
            </Link>
            <div className="flex gap-2.5">
              <button
                type="button"
                className="px-2 py-1 border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible: outline-2 focus-visible: outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
              >
                수정
              </button>
              <button
                type="button"
                className="px-2 py-1 border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible: outline-2 focus-visible: outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
              >
                삭제
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
