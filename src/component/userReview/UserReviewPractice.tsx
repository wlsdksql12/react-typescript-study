import { Outlet } from "react-router";
import UserCreateReview from "./UserCreateReview";
import { useUserReview } from "./useUserReview";

export default function UserReviewPractice() {
  const { users } = useUserReview();
  const maleUsers =
    users.data?.users.filter((prev) => prev.gender === "male") ?? [];
  const femaleUsers =
    users.data?.users.filter((prev) => prev.gender === "female") ?? [];
  return (
    <div className="border box-border rounded-md p-4 w-full max-w-4xl">
      <header className="mb-3.5">
        <span className="font-semibold">회원 관리 시스템</span>
      </header>
      <div className="flex justify-center items-center gap-2.5 mb-2.5">
        <div className="bg-[#27272A] text-white rounded-md flex flex-col flex-1 p-2">
          <span>전체 회원</span>
          <span>{users.data?.users.length}명</span>
        </div>
        <div className="bg-[#DBEAFE] text-[#1E40AF] rounded-md flex flex-col flex-1 p-2">
          <span>남성 회원</span>
          <span>{maleUsers.length}명</span>
        </div>
        <div className="bg-[#FCE7F3] text-[#9D174D] rounded-md flex flex-col flex-1 p-2">
          <span>여성 회원</span>
          <span>{femaleUsers.length}명</span>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-[250px_minmax(0,1fr)]">
        <UserCreateReview users={users} />
        <Outlet context={users} />
      </div>
    </div>
  );
}
