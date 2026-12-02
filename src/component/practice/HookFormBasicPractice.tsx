import { useForm } from "react-hook-form";

interface LoginForm {
  email: string;
  password: string;
}

export default function HookFormBasicPractice() {
  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setValue,
    reset,
    resetField,
    formState: {
      errors,
      dirtyFields,
      isDirty,
      touchedFields,
      isValid,
      isSubmitting,
    },
  } = useForm<LoginForm>({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const password = watch("password");

  const onSubmit = async (data: LoginForm) => {
    console.log(data);

    await new Promise<void>((resolve) => {
      setTimeout(() => {
        resolve();
        console.log("진행중...");
      }, 2000);
    });
  };
  console.log(isSubmitting);
  return (
    <div className="border box-border rounded-md w-full max-w-3xl p-4">
      <header>
        <h4 className="text-center">로그인</h4>
      </header>
      <hr />
      <form
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-1.5"
      >
        <label className="text-sm" htmlFor="email">
          이메일
        </label>
        <input
          id="email"
          type="email"
          {...register("email", {
            required: "이메일을 입력해 주세요.",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "올바른 이메일 형식이 아닙니다.",
            },
          })}
          placeholder="이메일을 입력해 주세요."
          className="p-1.5 border box-border rounded-md"
          readOnly={isSubmitting}
        />
        {errors.email ? (
          <span className="text-sm text-red-500">{errors.email.message}</span>
        ) : null}
        <div className="flex w-full gap-2.5">
          <button
            type="button"
            onClick={() =>
              setValue("email", "test@example.com", {
                shouldValidate: true,
                shouldDirty: true,
                shouldTouch: true,
              })
            }
            className="p-1 flex-1 border box-border rounded-md bg-blue-500 text-white enabled:hover:cursor-pointer
            enabled:hover:duration-300 enabled:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2
            disabled:bg-gray-400 disabled:text-black disabled:opacity-30"
            disabled={isSubmitting}
          >
            이메일 자동 입력
          </button>
          <button
            type="button"
            onClick={() => console.log(getValues("email"))}
            className="p-1 flex-1 border box-border rounded-md bg-blue-500 text-white enabled:hover:cursor-pointer
            enabled:hover:duration-300 enabled:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2
            disabled:bg-gray-400 disabled:text-black disabled:opacity-30"
            disabled={isSubmitting}
          >
            이메일 확인
          </button>
          <button
            type="button"
            onClick={() => resetField("email")}
            className="p-1 flex-1 border box-border rounded-md bg-blue-500 text-white enabled:hover:cursor-pointer
            enabled:hover:duration-300 enabled:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2
            disabled:bg-gray-400 disabled:text-black disabled:opacity-30"
            disabled={!dirtyFields.email || isSubmitting}
          >
            이메일 초기화
          </button>
        </div>
        <label className="text-sm" htmlFor="password">
          비밀번호
        </label>
        <input
          id="password"
          type="password"
          {...register("password", {
            required: "비밀번호를 입력해 주세요.",
            minLength: {
              value: 8,
              message: "비밀번호는 최소 8글자 이상이어야 합니다.",
            },
          })}
          placeholder="비밀번호를 입력해 주세요."
          className="p-1.5 border box-border rounded-md"
          readOnly={isSubmitting}
        />
        <div className="flex justify-between items-center">
          <span
            className={`text-[11px] ${password.length < 8 ? "text-red-500" : "text-green-500"}`}
          >
            현재 {password.length}글자 입력
          </span>
          <span className="text-[11px]">최소 8글자 이상</span>
        </div>
        {errors.password ? (
          <span className="text-sm text-red-500">
            {errors.password.message}
          </span>
        ) : null}
        <button
          type="button"
          onClick={() => resetField("password")}
          className="p-2 border box-border rounded-md bg-blue-500 text-white enabled:hover:duration-300 enabled:hover:-translate-y-0.5
          focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-gray-400 disabled:text-black disabled:opacity-30"
          disabled={!dirtyFields.password || isSubmitting}
        >
          비밀번호 초기화
        </button>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => reset()}
            className="p-2 mt-2 flex-1 rounded-md border box-border enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-0.5
             bg-blue-500 text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-gray-400 disabled:text-black disabled:opacity-30"
            disabled={!isDirty || isSubmitting}
          >
            전체 초기화
          </button>
          <button
            type="submit"
            className="p-2 mt-2 flex-1 rounded-md border box-border enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-0.5
             bg-blue-500 text-white focus-visible:outline-2 focus-visible:outline-offset-2 disabled:bg-gray-400 disabled:text-black disabled:opacity-30"
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? "로그인중..." : "로그인"}
          </button>
        </div>
      </form>
      <pre>isDirty: {JSON.stringify(isDirty, null, 2)}</pre>
      <pre>dirtyFields: {JSON.stringify(dirtyFields, null, 2)}</pre>
      <pre>touchedFields: {JSON.stringify(touchedFields, null, 2)}</pre>
      <pre>isValid: {JSON.stringify(isValid, null, 2)}</pre>
      <pre>isSubmitting: {JSON.stringify(isSubmitting, null, 2)}</pre>
    </div>
  );
}
