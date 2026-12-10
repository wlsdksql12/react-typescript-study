import { faCircleUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useForm } from "react-hook-form";
import { useUserReview } from "./useUserReview";

export default function UserListReview() {
  const { users } = useUserReview();
  const { register } = useForm({
    defaultValues: {
      searchKeyword: "",
      searchGender: "",
    },
  });
  return (
    <div className="border box-border rounded-md p-4 w-full">
      <header className="flex justify-between items-center my-2.5">
        <span className="font-semibold">회원 목록</span>
        <span>검색 결과 20명 / 20명</span>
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
            <option>전체 성별</option>
            <option>남성</option>
            <option>여성</option>
          </select>
          <button
            type="button"
            className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
          >
            검색 초기화
          </button>
        </div>
        <button
          type="button"
          className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30 max-w-fit items-end"
        >
          서버 새로고침
        </button>
      </div>
      <hr />
      <div className="flex flex-col gap-2">
        <div className="border box-border rounded-md p-2 grid grid-cols-[50px_minmax(0,1fr)]">
          <div className="flex justify-center pt-5">
            <FontAwesomeIcon icon={faCircleUser} size="2xl" />
          </div>
          <div>
            <div className="flex flex-col">
              <span className="font-semibold">Emily Johnson</span>
              <span className="text-sm">ID: 1 · 28세 · 여성</span>
              <span className="text-[12px]">emily@example.com</span>
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
              >
                상세보기
              </button>
              <button
                type="button"
                className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-orange-400 text-white border-orange-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                    enabled:hover:bg-red-500 enabled:hover:border-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
              >
                삭제
              </button>
            </div>
          </div>
        </div>
        <div className="border box-border rounded-md p-2 grid grid-cols-[50px_minmax(0,1fr)]">
          <div className="flex justify-center pt-5">
            <FontAwesomeIcon icon={faCircleUser} size="2xl" />
          </div>
          <div>
            <div className="flex flex-col">
              <span className="font-semibold">Emily Johnson</span>
              <span className="text-sm">ID: 1 · 28세 · 여성</span>
              <span className="text-[12px]">emily@example.com</span>
            </div>

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                className="border box-border rounded-md px-2 py-1 bg-blue-500 text-white border-blue-600 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
              >
                상세보기
              </button>
              <button
                type="button"
                className="px-2 py-1 border box-border rounded-md shrink-0 whitespace-nowrap bg-orange-400 text-white border-orange-500 enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-1
                    enabled:hover:bg-red-500 enabled:hover:border-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-[#EFEFEF] disabled:text-black disabled:opacity-30"
              >
                삭제
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
