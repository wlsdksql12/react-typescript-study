import { faArrowLeft, faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link, useParams } from "react-router";
import { useUserDetailReview } from "./useUserDetailReview";

export default function UserDetailReview() {
  const { userId } = useParams();
  const { userDetail } = useUserDetailReview(Number(userId));

  return (
    <div className="border box-border rounded-md p-4 w-full">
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
      <hr />
      <div className="grid grid-cols-[50px_minmax(0,1fr)] box-border rounded-md p-4 gap-2">
        <div className="flex justify-center">
          <FontAwesomeIcon icon={faCircleUser} size="3x" />
        </div>
        <div className="flex flex-col">
          <span className="font-semibold">
            {userDetail.data?.firstName} {userDetail.data?.lastName}
          </span>
          <span className="text-sm">회원 ID: {userDetail.data?.id}</span>
        </div>
      </div>
      <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
        <span>이름</span>
        <span>{userDetail.data?.firstName}</span>
      </div>
      <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
        <span>성</span>
        <span>{userDetail.data?.lastName}</span>
      </div>
      <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
        <span>이메일</span>
        <span>{userDetail.data?.email}</span>
      </div>
      <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
        <span>나이</span>
        <span>{userDetail.data?.age}세</span>
      </div>
      <div className="grid grid-cols-[200px_minmax(0,1fr)] p-1 box-border border-b items-center">
        <span>성별</span>
        <span>{userDetail.data?.gender === "male" ? "남성" : "여성"}</span>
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
    </div>
  );
}
