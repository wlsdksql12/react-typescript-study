import { useState } from "react";
import { useSettingsStore } from "../../stores/useSettingsStore";

function SettingsPreview() {
  const settings = useSettingsStore((state) => state.settings);

  return (
    <>
      <div
        className={`border-b box-border rounded-t-md p-4 ${
          settings.theme === "dark"
            ? "bg-black text-white border=[#E5E5E5]"
            : "bg-white text-black"
        } text-[${settings.fontSize}] text-sm text-[#CBCBCB] flex flex-1 flex-col gap-2.5 text-center h-auto`}
      >
        화면 설정 미리보기
        <span className={`text-[${settings.fontSize}px]`}>
          안녕하세요. Zustand 실습입니다.
        </span>
        <span className={`text-[${settings.fontSize}px]`}>
          현재 설정에 따라 테마와 글자 크기가 변경됩니다.
        </span>
      </div>
      <div className="flex justify-between items-center border-b p-2">
        <span>현재 설정</span>
        <div className="flex gap-1.5">
          <span className="border-0 box-border px-2 py-1 rounded-md bg-[#F1F0FF] text-[#5048BB]">
            {settings.theme}
          </span>
          <span className="border-0 box-border px-2 py-1 rounded-md bg-[#F1F0FF] text-[#5048BB]">
            {settings.fontSize}px
          </span>
        </div>
      </div>
    </>
  );
}

function SettingsControls() {
  const setttings = useSettingsStore((state) => state.settings);
  const setTheme = useSettingsStore((state) => state.setTheme);
  const setFontSize = useSettingsStore((state) => state.setFontSize);
  const reset = useSettingsStore((state) => state.reset);
  const [selectButton, setSelectButton] = useState(1);

  const isValid = setttings.theme === "light" && setttings.fontSize === 16;

  return (
    <div className="flex flex-col gap-2 p-2 ">
      <div className="flex justify-between items-center gap-2 flex-1 border-b box-border pb-2">
        <span>테마</span>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setTheme("light");
              setSelectButton(1);
            }}
            className={`border box-border rounded-md px-2 py-1 enabled:hover:cursor-pointer enabled:hover:bg-[#E5E5E5]
            active:translate-y-0.5 ${selectButton === 1 ? "bg-gray-600 text-white" : ""}`}
          >
            라이트 모드
          </button>
          <button
            onClick={() => {
              setTheme("dark");
              setSelectButton(2);
            }}
            className={`border box-border rounded-md px-2 py-1 enabled:hover:cursor-pointer enabled:hover:bg-[#E5E5E5]
            active:translate-y-0.5 ${selectButton === 2 ? "bg-gray-600 text-white" : ""}`}
          >
            다크 모드
          </button>
        </div>
      </div>
      <div className="flex justify-between items-center gap-2 flex-1 border-b box-border pb-3">
        <span>글자크기</span>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setFontSize(-2);
            }}
            className={`border box-border rounded-md px-2 py-1 enabled:hover:cursor-pointer enabled:hover:bg-[#E5E5E5]
            enabeld:active:translate-y-0.5`}
            disabled={setttings.fontSize === 12}
          >
            -2 px
          </button>
          <span className="font-semibold">{setttings.fontSize}px</span>
          <button
            onClick={() => {
              setFontSize(2);
            }}
            className={`border box-border rounded-md px-2 py-1 enabled:hover:cursor-pointer enabled:hover:bg-[#E5E5E5]
            enabeld:active:translate-y-0.5`}
            disabled={setttings.fontSize === 24}
          >
            +2 px
          </button>
        </div>
      </div>
      <button onClick={reset} disabled={isValid}>
        설정 초기화
      </button>
    </div>
  );
}

export default function ZustandSettingsPractice() {
  return (
    <div className="flex flex-col border box-border rounded-md w-full max-w-3xl gap-1.5">
      {/* <header>
        <h5>화면 설정 관리</h5>
      </header> */}
      <SettingsPreview />
      <SettingsControls />
    </div>
  );
}
