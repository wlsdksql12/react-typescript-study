import { useQueryClient } from "@tanstack/react-query";
import QueryPostCreatePractice from "./QueryPostCreatePractice";
import QueryPostListPractice from "./QueryPostListPractice";

export default function QueryPostManagerPractice() {
  const queryClient = useQueryClient();
  const handleRefresh = () => {
    queryClient.invalidateQueries({
      queryKey: ["posts"],
      exact: true,
    });
  };

  return (
    <div className="border box-border rounded-md p-4 flex flex-col gap-2.5">
      <header>
        <span className="font-semibold">TanStack Query 게시글 관리</span>
      </header>
      <QueryPostCreatePractice />
      <QueryPostListPractice />
      <div>
        <button
          type="button"
          onClick={handleRefresh}
          className="flex justify-self-end px-3 py-2 rounded-md border box-border enabled:hover:cursor-pointer"
        >
          서버 목록 새로고침
        </button>
      </div>
    </div>
  );
}
