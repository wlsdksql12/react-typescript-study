import { useForm } from "react-hook-form";

interface LoginForm {
  email: string;
  password: string;
}

export default function HookFormBasicPractice() {
  const { register, handleSubmit } = useForm<LoginForm>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: LoginForm) => {
    console.log(data);
  };
  return (
    <div
      onSubmit={handleSubmit(onSubmit)}
      className="border box-border rounded-md w-full max-w-3xl p-4"
    >
      <header>
        <h4 className="text-center">로그인</h4>
      </header>
      <hr />
      <form className="flex flex-col gap-1.5">
        <label className="text-sm">이메일</label>
        <input
          type="email"
          {...register("email")}
          className="p-1.5 border box-border rounded-md"
        />
        <label className="text-sm">비밀번호</label>
        <input
          type="password"
          {...register("password")}
          className="p-1.5 border box-border rounded-md"
        />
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
