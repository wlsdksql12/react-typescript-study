import { useIntegratedPosts } from "./useIntegratedPosts";

interface QueryPostIntegratedListProps {
  setPostId: React.Dispatch<React.SetStateAction<number>>;
}

export default function QueryPostIntegratedList({
  setPostId,
}: QueryPostIntegratedListProps) {
  const { post } = useIntegratedPosts();
  console.log(post.data);
  return (
    <div className="border box-border rounded-md p-2">
      <header>
        <span className="font-semibold mt-2.5 ">게시글 목록</span>
      </header>
      <hr />
      {post.isPending ? (
        <p>게시글 목록을 불러오는 중입니다.</p>
      ) : post.isError ? (
        <p>게시글 목록을 불러오지 못했습니다.</p>
      ) : post.data.length === 0 ? (
        <p>게시글이 없습니다.</p>
      ) : (
        post.data.map((prev) => (
          <div key={prev.id} className="border box-border rounded-md mb-2.5">
            <div className="flex flex-col p-2">
              <span
                className="text-sm font-semibold wrap-anywhere min-w-0 hover:cursor-pointer"
                onClick={() => setPostId(prev.id)}
              >
                {prev.title}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
