import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useForm } from "react-hook-form";
import { Link, useOutletContext } from "react-router";
import type { userListReviewData } from "./userReview.schema";
import type { UseQueryResult } from "@tanstack/react-query";
import { useUserDeleteReview } from "./useUserDeleteReview";

export default function UserListReview() {
  const users = useOutletContext<UseQueryResult<userListReviewData, Error>>();
  const { userDelete } = useUserDeleteReview();
  const {
    register,
    reset,
    watch,
    formState: { isDirty },
  } = useForm({
    defaultValues: {
      searchKeyword: "",
      searchGender: "",
    },
  });

  const usersFiltered = users.data?.users.filter((prev) => {
    const name = prev.firstName + prev.lastName;

    const searchKeyword =
      name
        .toUpperCase()
        .includes(watch("searchKeyword").trim().toUpperCase()) ||
      prev.email
        .toUpperCase()
        .includes(watch("searchKeyword").trim().toUpperCase());

    const selectGender =
      watch("searchGender") === ""
        ? prev
        : prev.gender === watch("searchGender");

    return searchKeyword && selectGender;
  });

  return (
    <div className="border box-border rounded-md p-4 w-full md:h-120">
      <header className="flex justify-between items-center my-2.5">
        <span className="font-semibold">회원 목록</span>
        <span>
          검색 결과 {usersFiltered?.length}명 / {users.data?.users.length}명
        </span>
      </header>
      <div className="flex flex-col gap-2.5">
        <input
          {...register("searchKeyword")}
          className="p-1.5 border box-border rounded-md w-full"
          placeholder="이름 또는 이메일 검색"
        />
        <div className="flex justify-between items-center gap-2">
          <select
            {...register("searchGender")}
            className="p-1.5 border box-border rounded-md flex flex-1"
          >
            <option value="">전체 성별</option>
            <option value="male">남성</option>
            <option value="female">여성</option>
          </select>
          <button
            type="button"
            onClick={() => reset()}
            className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
            disabled={users.isRefetching || userDelete.isPending || !isDirty}
          >
            검색 초기화
          </button>
        </div>
        <button
          type="button"
          onClick={() => users.refetch()}
          className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30 max-w-fit self-end"
          disabled={users.isRefetching || userDelete.isPending}
        >
          {users.isRefetching ? "서버 새로고침중..." : "서버 새로고침"}
        </button>
      </div>
      <hr />
      {(!users.isPending && users.isFetching) || users.isRefetching ? (
        <p className="text-sm">최신 데이터를 받아오는중입니다...</p>
      ) : null}
      <div className="flex flex-col gap-2 md:h-72 md:overflow-scroll md:[scroll-width:none] md:[&::-webkit-scrollbar]:hidden">
        {users.isPending ? (
          <p className="flex flex-1 justify-center items-center">
            회원 목록를 불러오는 중입니다...
          </p>
        ) : users.isError ? (
          <p className="flex flex-1 justify-center items-center text-red-500">
            회원 목록을 불러오지 못했습니다.
          </p>
        ) : users.data.users.length === 0 ? (
          <p className="flex flex-1 justify-center items-center text-red-500">
            회원 목록이 없습니다.
          </p>
        ) : usersFiltered === undefined || usersFiltered.length === 0 ? (
          <p className="flex flex-1 justify-center items-center text-red-500">
            조건에 맞는 회원이 없습니다.
          </p>
        ) : (
          usersFiltered.map((prev) => (
            <div
              key={prev.id}
              className="border box-border rounded-md p-2 grid grid-cols-[50px_minmax(0,1fr)]"
            >
              <div className="flex justify-center pt-5">
                <FontAwesomeIcon icon={faCircleUser} size="2xl" />
              </div>
              <div>
                <div className="flex flex-col">
                  <span className="font-semibold">
                    {prev.firstName} {prev.lastName}
                  </span>
                  <span className="text-sm">
                    ID: {prev.id} · {prev.age}세 ·{" "}
                    {prev.gender === "male" ? "남자" : "여자"}
                  </span>
                  <span className="text-[12px]">{prev.email}</span>
                </div>

                <div className="flex justify-end gap-2.5">
                  <Link
                    to={`/user-review/${prev.id}`}
                    className="border box-border rounded-md px-2 py-1 no-underline bg-blue-500 text-white border-blue-600 hover:cursor-pointer duration-300 hover:-translate-y-1
                    focus-visible:outline-2 focus-visible:outline-offset-2 aria-disabled:bg-[#EFEFEF] aria-disabled:text-black aria-disabled:opacity-30 aria-disabled:cursor-default aria-disabled:translate-0"
                    aria-disabled={
                      users.isRefetching ? true : false || userDelete.isPending
                    }
                    onClick={(e) => {
                      if (users.isRefetching) e.preventDefault();
                    }}
                  >
                    상세보기
                  </Link>
                  <button
                    type="button"
                    onClick={() => userDelete.mutate(prev.id)}
                    className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-orange-400 text-white border-orange-500 enabled:hover:cursor-pointer duration-300 enabled:hover:-translate-y-1
                    enabled:hover:bg-red-500 enabled:hover:border-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
                    disabled={users.isRefetching || userDelete.isPending}
                  >
                    {userDelete.isPending ? "삭제중..." : "삭제"}
                  </button>
                </div>
                {userDelete.isError && prev.id === userDelete.variables ? (
                  <span className="font-semibold text-sm text-red-500">
                    회원 정보 삭제에 실패했습니다.
                  </span>
                ) : null}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
