import { useState } from "react";
import { useTaskStore, type Task } from "../../stores/useTaskStore";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface TaskItemProp {
  prev: Task;
}

function TaskSummary() {
  const tasks = useTaskStore((state) => state.tasks);
  const completedTask = tasks.filter((prev) => prev.completed === true);
  const incompleteTask = tasks.filter((prev) => prev.completed === false);
  const completion = Math.round((completedTask.length / tasks.length) * 100);

  return (
    <div className="bg-[#103D39] flex rounded-t-md p-3 w-full box-border">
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
        <span className="text-[#A6F1B6] font-semibold">
          {isNaN(completion) ? 0 : completion}%
        </span>
      </div>
    </div>
  );
}

function TaskCreateForm() {
  const [newTask, setNewTask] = useState("");
  const createTask = useTaskStore((state) => state.addTask);

  return (
    <div className="border-0 box-border p-2 flex flex-col gap-2">
      <span className="font-semibold">새 학습 항목</span>
      <div className="flex justify-between items-center gap-2">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="p-2 border box-border rounded-md flex flex-1"
          placeholder="학습한 내용을 입력하세요"
        />
        <button
          type="button"
          onClick={() => {
            createTask(newTask);
            setNewTask("");
          }}
          className="px-3.5 py-2 border box-border rounded-md bg-[#066654] text-white enabled:hover:cursor-pointer enabled:hover:bg-[#044C40]
          disabled:opacity-30"
          disabled={newTask.trim().length === 0}
        >
          + 추가
        </button>
      </div>
    </div>
  );
}

function TaskList() {
  const tasks = useTaskStore((state) => state.tasks);

  return tasks.map((prev) => <TaskItem prev={prev} key={prev.id} />);
}

function TaskItem({ prev }: TaskItemProp) {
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
}

export default function ZustandTaskPractice() {
  return (
    <div className="border box-border rounded-md w-full max-w-3xl">
      <TaskSummary />
      <TaskCreateForm />
      <TaskList />
    </div>
  );
}
