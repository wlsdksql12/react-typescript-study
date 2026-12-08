import { Link, useParams } from "react-router";
import { usePostDetailReview } from "./usePostDetailReview";
import { faChevronLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { usePostPatchReview } from "./usePostPatchReview";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  postEditReviewSchema,
  type postEditReviewData,
} from "./postReview.schema";

export default function PostDetailReview() {
  const { postId } = useParams();
  const { post } = usePostDetailReview(Number(postId));
  const { postPatch } = usePostPatchReview(Number(postId));
  const [editShow, setEditShow] = useState(false);
  const {
    register,
    reset,
    handleSubmit,
    watch,
    formState: { errors, isValid, isSubmitting, defaultValues },
  } = useForm({
    defaultValues: {
      title: "",
      id: Number(postId),
    },
    resolver: zodResolver(postEditReviewSchema),
    mode: "onChange",
  });

  const postData = post.data;

  const onSubmit = async (data: postEditReviewData) => {
    if (!postData || data.title === postData.title.trim()) return;

    try {
      await postPatch.mutateAsync(data);

      reset();
      setEditShow(false);
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = () => {
    reset();
    setEditShow(true);
  };
  console.log(defaultValues);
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
      ) : editShow ? (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-2 mb-3.5">
            <label htmlFor="newTitle">수정할 제목</label>
            <input
              id="newTitle"
              {...register("title")}
              className="p-1.5 rounded-md border box-border"
              placeholder="수정할 제목을 입력해주세요."
              readOnly={isSubmitting}
            />
            {errors.title ? (
              <span className="text-sm text-red-500">
                {errors.title.message}
              </span>
            ) : null}
          </div>
          <div className="flex gap-2.5 justify-self-end">
            <button
              type="button"
              onClick={() => {
                reset();
                setEditShow(false);
              }}
              className="px-2 py-1 no-underline border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
              disabled={isSubmitting}
            >
              취소
            </button>
            <button
              type="submit"
              className="px-2 py-1 no-underline border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
              disabled={
                !isValid ||
                isSubmitting ||
                watch("title").trim().length === 0 ||
                watch("title").trim() === postData.title.trim()
              }
            >
              {isSubmitting ? "수정중..." : "수정"}
            </button>
          </div>
          {postPatch.isError ? (
            <p className="text-sm text-red-500">게시글 수정에 실패했습니다.</p>
          ) : watch("title").trim() === postData.title.trim() ? (
            <p className="text-sm text-red-500">
              수정할 제목이 현재 제목과 같습니다.
            </p>
          ) : null}
        </form>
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
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
            >
              <FontAwesomeIcon icon={faChevronLeft} />
              목록으로
            </Link>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={handleEdit}
                className="px-2 py-1 border box-border rounded-md bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
              >
                수정
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
