import { useState } from "react";
import { useCounterStore } from "../../stores/useCounterStore";

function CounterDisplay() {
  const count = useCounterStore((state) => state.count);

  return (
    <div className="border box-border rounded-md bg-black text-white flex flex-col p-2">
      <span className="text-center">현재 숫자</span>
      <span className="text-center text-5xl">{count.toLocaleString("KR")}</span>
    </div>
  );
}

function CounterControls() {
  const count = useCounterStore((state) => state.count);
  const increase = useCounterStore((state) => state.increase);
  const decrease = useCounterStore((state) => state.decrease);
  const reset = useCounterStore((state) => state.reset);
  const [changeCount, setChangeCount] = useState("");

  const amount = Number(changeCount);

  const isValid =
    changeCount.trim() !== "" && Number.isInteger(amount) && amount > 0;

  return (
    <>
      <div className="flex flex-col">
        <label htmlFor="changeCount" className="text-sm">
          변경할 숫자
        </label>
        <input
          id="changeCount"
          value={changeCount ?? ""}
          type="number"
          onChange={(e) => setChangeCount(e.target.value)}
          className="p-2 border box-border rounded-4xl"
          placeholder="1 이상의 정수를 입력하세요."
        />
      </div>
      <div className="flex justify-between items-center gap-2">
        <button
          type="button"
          onClick={() => decrease(amount)}
          className="border box-border rounded-4xl flex-1 enabled:hover:cursor-pointer"
          disabled={count === 0 || !isValid}
        >
          감소
        </button>
        <button
          type="button"
          onClick={reset}
          className="border box-border rounded-4xl flex-1 enabled:hover:cursor-pointer"
          disabled={count === 0}
        >
          리셋
        </button>
        <button
          type="button"
          onClick={() => increase(amount)}
          className="border box-border rounded-4xl flex-1 enabled:hover:cursor-pointer"
          disabled={!isValid}
        >
          증가
        </button>
      </div>
    </>
  );
}

function CounterDoubleDisplay() {
  const doubleCount = useCounterStore((state) => state.count * 2);
  return (
    <>
      <hr className="w-[inherit]" />
      <div className="flex justify-between items-center">
        <span>현재 숫자의 두 배</span>
        <span>{doubleCount.toLocaleString("ko-KR")}</span>
      </div>
    </>
  );
}

export default function ZustandBasicPractice() {
  return (
    <div className="border box-border rounded-md p-4 w-full max-w-3xl flex flex-col gap-2">
      <header>
        <span>Zustand 카운터 실습</span>
      </header>
      <CounterDisplay />
      <CounterControls />
      <CounterDoubleDisplay />
    </div>
  );
}
