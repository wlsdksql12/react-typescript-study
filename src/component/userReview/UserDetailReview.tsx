import { faArrowLeft, faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useOutletContext, useParams } from "react-router";
import { useUserDetailReview } from "./useUserDetailReview";
import type { userListReviewData } from "./userReview.schema";
import type { UseQueryResult } from "@tanstack/react-query";

export default function UserDetailReview() {
  const { userId } = useParams();
  const users = useOutletContext<UseQueryResult<userListReviewData, Error>>();
  // const { userDetail } = useUserDetailReview(Number(userId));
  const userDetail = users.data?.users.find(
    (prev) => prev.id === Number(userId),
  );

  return (
    <div className="border box-border rounded-md p-4 w-full flex flex-col">
      <header className="flex justify-between items-center">
        <p className="font-semibold">회원 상세 정보</p>
        <Link
          to="/user-review"
          className="border box-border rounded-md px-2 py-1 h-fit no-underline bg-blue-500 text-white hover:cursor-pointer duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <FontAwesomeIcon icon={faArrowLeft} size="xs" />
          목록으로
        </Link>
      </header>
      <hr className="w-[inherit]" />
      {users.isError || users.isFetching || userDetail === undefined ? (
        <>
          <span className="flex justify-center items-center flex-1 text-red-500">
            회원 상세 정보를 불러오지 못했습니다.
          </span>
          <button
            type="button"
            onClick={() => users.refetch()}
            className="border box-border rounded-md px-2 py-1 bg-orange-400 text-white border-orange-500 enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-1
            focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
            disabled={users.isFetching}
          >
            {users.isFetching ? "새로 고침중..." : "새로 고침"}
          </button>
        </>
      ) : (
        <>
          <div className="grid grid-cols-[50px_minmax(0,1fr)] box-border rounded-md p-4 gap-2">
            <div className="flex justify-center">
              <FontAwesomeIcon icon={faCircleUser} size="3x" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold">
                {userDetail.firstName} {userDetail.lastName}
              </span>
              <span className="text-sm">회원 ID: {userDetail.id}</span>
            </div>
          </div>
          <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
            <span>이름</span>
            <span>{userDetail.firstName}</span>
          </div>
          <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
            <span>성</span>
            <span>{userDetail.lastName}</span>
          </div>
          <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
            <span>이메일</span>
            <span>{userDetail.email}</span>
          </div>
          <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
            <span>나이</span>
            <span>{userDetail.age}세</span>
          </div>
          <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
            <span>성별</span>
            <span>{userDetail.gender === "male" ? "남성" : "여성"}</span>
          </div>
          <div className="mt-5">
            <Link
              to={`/user-review/${userId}/detail`}
              className="border box-border rounded-md px-2 py-1 w-fit no-underline bg-blue-500 text-white 
          hover:cursor-pointer duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 items-end
          flex justify-self-end"
            >
              회원 정보 수정
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
