import { Outlet } from "react-router";
import QueryPostIntegratedList from "./QueryPostIntegratedList";
import QueryPostIntegratedPrevie from "./QueryPostIntegratedPreview";
import { useState } from "react";

export default function QueryPostIntegratedPractice() {
  const [postId, setPostId] = useState<number>(0);
  return (
    <div className="border box-border rounded-md p-4 w-full max-w-3xl">
      <header>
        <h4>TanStack Query 게시글 관리</h4>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-[300px_minmax(0,1fr)] gap-2">
        <QueryPostIntegratedList setPostId={setPostId} />
        {/* <Outlet /> */}
        <QueryPostIntegratedPrevie postId={postId} />
      </div>
    </div>
  );
}
