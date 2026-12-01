import { useForm } from "react-hook-form";

interface LoginForm {
  email: string;
  password: string;
}

export default function HookFormBasicPractice() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    mode: "onSubmit",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginForm) => {
    console.log(data);
  };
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
        />
        {errors.email ? (
          <span className="text-sm text-red-500">{errors.email.message}</span>
        ) : null}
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
        />
        {errors.password ? (
          <span className="text-sm text-red-500">
            {errors.password.message}
          </span>
        ) : null}
        <button
          type="submit"
          className="p-2 mt-2 rounded-md border box-border enabled:hover:cursor-pointer enabled:hover:duration-300 enabled:hover:-translate-y-0.5 bg-blue-500 text-white
          enabled:hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          로그인
        </button>
      </form>
    </div>
  );
}
