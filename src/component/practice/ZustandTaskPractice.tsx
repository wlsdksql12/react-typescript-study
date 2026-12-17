import { memo, useState } from "react";
import { useTaskStore, type Task } from "../../stores/useTaskStore";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface TaskItemProp {
  prev: Task;
}

function TaskSummary() {
  console.log("TaskSummary 렌더링");
  const tasks = useTaskStore((state) => state.tasks);
  const completedTask = tasks.filter((prev) => prev.completed === true);
  const incompleteTask = tasks.filter((prev) => prev.completed === false);
  const completion =
    tasks.length === 0
      ? 0
      : Math.round((completedTask.length / tasks.length) * 100);

  return (
    <div className="bg-[#103D39] flex flex-col rounded-t-md p-3 w-full box-border">
      <div className="flex justify-between items-center flex-1">
        <ul className="flex gap-2 list-none pl-0">
          <li>
            <span className="text-[#DCF3EA]">전체 </span>
            <span className="text-white">{tasks.length}</span>
          </li>
          <li>
            <span className="text-[#DCF3EA]">완료 </span>
            <span className="text-white">{completedTask.length}</span>
          </li>
          <li>
            <span className="text-[#DCF3EA]">남음 </span>
            <span className="text-white">{incompleteTask.length}</span>
          </li>
        </ul>
        <span className="text-[#A6F1B6] font-semibold">{completion}%</span>
      </div>

      <div className="w-full h-2 bg-[#3C615E] rounded-full overflow-hidden">
        <div
          className="w-1/2 h-full bg-[#93E4BD] rounded-full duration-300"
          style={{ width: `${completion}%` }}
        />
      </div>
    </div>
  );
}

function TaskCreateForm() {
  console.log("TaskCreateForm 렌더링");
  const [newTask, setNewTask] = useState("");
  const createTask = useTaskStore((state) => state.addTask);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    createTask(newTask.trim());
    setNewTask("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-0 box-border p-2 flex flex-col gap-2"
    >
      <span className="font-semibold">새 학습 항목</span>
      <div className="flex justify-between items-center gap-2">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="p-2 border box-border rounded-md flex flex-1"
          placeholder="학습한 내용을 입력하세요"
        />
        <button
          type="submit"
          className="px-3.5 py-2 border box-border rounded-md bg-[#066654] text-white enabled:hover:cursor-pointer enabled:hover:bg-[#044C40]
          disabled:opacity-30"
          disabled={newTask.trim().length === 0}
        >
          + 추가
        </button>
      </div>
    </form>
  );
}

function TaskList() {
  console.log("TaskList 렌더링");
  const tasks = useTaskStore((state) => state.tasks);

  return tasks.length === 0 ? (
    <p className="text-center">등록된 학습 항목이 없습니다.</p>
  ) : (
    tasks.map((prev) => <TaskItem prev={prev} key={prev.id} />)
  );
}

const TaskItem = memo(function TaskItem({ prev }: TaskItemProp) {
  console.log(`TaskItem ${prev.id}번 렌더링`);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const removeTask = useTaskStore((state) => state.removeTask);

  return (
    <div className="p-5 border-t box-border flex justify-between items-center">
      <div>
        <input
          type="checkbox"
          checked={prev.completed}
          onChange={() => toggleTask(prev.id)}
        />
        <span className={`${prev.completed ? "line-through opacity-30" : ""}`}>
          {prev.title}
        </span>
      </div>
      <button
        type="button"
        onClick={() => removeTask(prev.id)}
        className="border-0 box-border p-2 bg-inherit enabled:hover:cursor-pointer enabled:hover:bg-[#FFEFEE] enabled:hover:text-[#C85636]
        enabled:hover:rounded-md"
      >
        <FontAwesomeIcon icon={faTrash} /> 삭제
      </button>
    </div>
  );
});

export default function ZustandTaskPractice() {
  console.log("ZustandTaskPractice 렌더링");
  return (
    <div className="border box-border rounded-md w-full max-w-3xl">
      <TaskSummary />
      <TaskCreateForm />
      <TaskList />
    </div>
  );
}
