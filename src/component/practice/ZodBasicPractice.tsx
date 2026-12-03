import { useState } from "react";
import { z } from "zod";
import { postSchema } from "./post.schema";

export default function ZodBasicPractice() {
  const [selectIndex, setSelectIndex] = useState<number>(0);
  const [testData, setTestData] = useState<z.infer<typeof postSchema>>({
    title: "React 공부",
    body: "오늘부터 Zod를 공부합니다.",
    userId: 1,
  });

  const handleNormalData = () => {
    setSelectIndex(0);

    setTestData({
      title: "React 공부",
      body: "오늘부터 Zod를 공부합니다.",
      userId: 1,
    });
  };

  const handleTitleError = () => {
    setSelectIndex(1);

    setTestData({
      title: "안",
      body: "오늘부터 Zod를 공부합니다.",
      userId: 1,
    });
  };

  const handleBodyError = () => {
    setSelectIndex(2);

    setTestData({
      title: "React 공부",
      body: "짧은 본문",
      userId: 1,
    });
  };

  const handleTypeError = () => {
    setSelectIndex(3);

    setTestData({
      title: "React 공부",
      body: "오늘부터 Zod를 공부합니다.",
      userId: "1",
    });
  };

  const handleMultipleError = () => {
    setSelectIndex(4);

    setTestData({
      title: "   ",
      body: "짧은 본문",
      userId: 0,
    });
  };

  //   const handleValidation = () => {
  //     const result = postSchema.safeParse(testData);

  //     console.log(result);
  //   };

  return (
    <div className="border box-border rounded-md w-full max-w-3xl p-4">
      <header className="text-center">
        <span className="font-semibold">Zod 데이터 검증</span>
      </header>
      <hr />
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={handleNormalData}
          className={`p-1.5 border box-border rounded-[17px] enabled:hover:duration-300 enabled:hover:bg-blue-300 enabled:hover:-translate-y-1 enabled:hover:cursor-pointer
        ${selectIndex === 0 ? "bg-blue-500" : null}`}
        >
          정상 데이터
        </button>
        <button
          type="button"
          onClick={handleTitleError}
          className={`p-1.5 border box-border rounded-[17px] enabled:hover:duration-300 enabled:hover:bg-blue-300 enabled:hover:-translate-y-1 enabled:hover:cursor-pointer
        ${selectIndex === 1 ? "bg-blue-500" : null}`}
        >
          제목 오류
        </button>
        <button
          type="button"
          onClick={handleBodyError}
          className={`p-1.5 border box-border rounded-[17px] enabled:hover:duration-300 enabled:hover:bg-blue-300 enabled:hover:-translate-y-1 enabled:hover:cursor-pointer
        ${selectIndex === 2 ? "bg-blue-500" : null}`}
        >
          본문 오류
        </button>
        <button
          type="button"
          onClick={handleTypeError}
          className={`p-1.5 border box-border rounded-[17px] enabled:hover:duration-300 enabled:hover:bg-blue-300 enabled:hover:-translate-y-1 enabled:hover:cursor-pointer
        ${selectIndex === 3 ? "bg-blue-500" : null}`}
        >
          타입 오류
        </button>
        <button
          type="button"
          onClick={handleMultipleError}
          className={`p-1.5 border box-border rounded-[17px] enabled:hover:duration-300 enabled:hover:bg-blue-300 enabled:hover:-translate-y-1 enabled:hover:cursor-pointer
        ${selectIndex === 4 ? "bg-blue-500" : null}`}
        >
          복합 오류
        </button>
      </div>
      <div>
        <p className="font-semibold">검사할 데이터</p>
        {testData !== null ? (
          <pre>{JSON.stringify(testData, null, 2)}</pre>
        ) : null}
      </div>
      {/* <button
        type="button"
        onClick={handleValidation}
        className="w-full p-1.5 border box-border rounded-md enabled:hover:cursor-pointer "
      >
        유효성 검사 실행
      </button> */}
      {postSchema.safeParse(testData).success === true ? (
        <p className="text-green-500">검사 성공</p>
      ) : (
        <p className="text-red-500">검사 실패</p>
      )}
    </div>
  );
}
