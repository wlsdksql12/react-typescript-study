import { useReducer } from "react";
import usePaginatedPosts from "./usePaginatedPosts";
import { faAngleLeft, faAngleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

type CounterState = {
  count: number;
};

type CounterAction = { type: "increment" } | { type: "decrement" };

function counterReducer(state: CounterState, action: CounterAction) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
  }
}

export default function QueryPostPaginationPractice() {
  const [state, dispatch] = useReducer(counterReducer, { count: 1 });
  const { paginatedPosts } = usePaginatedPosts(state.count);
  //   const [pageNumber, setPageNumber] = useState(1);
  console.log(paginatedPosts.data);
  return (
    <div className="border box-border rounded-md w-full max-w-3xl p-4">
      <header className=" mb-2">
        <span className="font-semibold">게시글 목록(페이지네이션)</span>
      </header>
      {paginatedPosts.isPending ? (
        <p>게시글을 불러오는중 입니다.</p>
      ) : paginatedPosts.isError ? (
        <p>게시글을 불러오는데 실패했습니다.</p>
      ) : paginatedPosts.data.length === 0 ? (
        <p>게시글이 없습니다.</p>
      ) : (
        paginatedPosts.data.map((prev) => (
          <div key={prev.id} className="border box-border rounded-md mb-2">
            <div className="flex flex-col p-2 gap-2 sm:flex-row sm:justify-between">
              <span className="font-semibold wrap-anywhere min-w-0">
                {prev.title}
              </span>
              <span className="text-sm whitespace-nowrap shrink-0">
                ID: {prev.id}
              </span>
            </div>
            <p className="p-1">{prev.body}</p>
          </div>
        ))
      )}
      {paginatedPosts.isPlaceholderData ? (
        <p>새 페이지 데이터를 불러오는 중입니다.</p>
      ) : null}
      <div className="flex justify-center items-center gap-1.5">
        <button
          onClick={() => dispatch({ type: "decrement" })}
          className="border box-border rounded-md px-3 py-2 enabled:text-white enabled:bg-blue-600 enabled:hover:cursor-pointer
          focus-visible:outline-2 focus-visible:outline-offset-2"
          disabled={state.count === 1}
        >
          <FontAwesomeIcon icon={faAngleLeft} size="lg" />
          이전
        </button>
        <span>{state?.count} / 3</span>
        <button
          onClick={() => dispatch({ type: "increment" })}
          className="border box-border rounded-md px-3 py-2 enabled:text-white enabled:bg-blue-600 enabled:hover:cursor-pointer
          focus-visible:outline-2 focus-visible:outline-offset-2"
          disabled={
            state.count === 3 ||
            paginatedPosts.isPending ||
            paginatedPosts.isPlaceholderData
          }
        >
          다음
          <FontAwesomeIcon icon={faAngleRight} size="lg" />
        </button>
      </div>
    </div>
  );
}
