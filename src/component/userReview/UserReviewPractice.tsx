import { Outlet } from "react-router";
import UserCreateReview from "./UserCreateReview";

export default function UserReviewPractice() {
  return (
    <div className="border box-border rounded-md p-4 w-full max-w-4xl">
      <header>
        <p className="font-semibold">회원 관리 시스템</p>
      </header>
      <div className="flex justify-center items-center gap-2.5 mb-2.5">
        <div className="bg-[#27272A] text-white rounded-md flex flex-col flex-1 p-2">
          <span>전체 회원</span>
          <span>20명</span>
        </div>
        <div className="bg-[#DBEAFE] text-[#1E40AF] rounded-md flex flex-col flex-1 p-2">
          <span>전체 회원</span>
          <span>20명</span>
        </div>
        <div className="bg-[#FCE7F3] text-[#9D174D] rounded-md flex flex-col flex-1 p-2">
          <span>전체 회원</span>
          <span>20명</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-[250px_minmax(0,1fr)]">
        <UserCreateReview />
        <Outlet />
      </div>
    </div>
  );
}
