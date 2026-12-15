import { useCounterStore } from "../../stores/useCounterStore";

function CounterDisplay() {
  const count = useCounterStore((state) => state.count);

  return (
    <div className="border box-border rounded-md bg-black text-white flex flex-col p-2">
      <span className="text-center">현재 숫자</span>
      <span className="text-center text-5xl">{count}</span>
    </div>
  );
}

function CounterControls() {
  const count = useCounterStore((state) => state.count);
  const increase = useCounterStore((state) => state.increase);
  const decrease = useCounterStore((state) => state.decrease);
  const reset = useCounterStore((state) => state.reset);

  return (
    <div className="flex justify-between items-center gap-2">
      <button
        type="button"
        onClick={decrease}
        className="border box-border rounded-4xl flex-1 enabled:hover:cursor-pointer"
        disabled={count === 0}
      >
        감소 -1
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
        onClick={increase}
        className="border box-border rounded-4xl flex-1 enabled:hover:cursor-pointer"
      >
        증가 +1
      </button>
    </div>
  );
}

function CounterDoubleDisplay() {
  const doubleCount = useCounterStore((state) => state.count * 2);
  return (
    <>
      <hr className="w-[inherit]" />
      <div className="flex justify-between items-center">
        <span>현재 숫자의 두 배</span>
        <span>{doubleCount}</span>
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
