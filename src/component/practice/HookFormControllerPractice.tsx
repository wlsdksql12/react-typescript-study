import { useForm, Controller } from "react-hook-form";
import CategorySelect from "./CategorySelect";

interface PostForm {
  title: string;
  category: string;
}

export default function HookFormControllerPractice() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    control,
    formState: { errors, isValid },
  } = useForm<PostForm>({
    defaultValues: { title: "", category: "" },

    mode: "onChange",
  });

  const title = watch("title");

  const onSubmit = (data: PostForm) => {
    console.log(data);
  };

  console.log(watch("title"), watch("category"));
  console.log(isValid);
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="border box-border rounded-md w-full max-w-3xl p-4"
    >
      <header className="text-center">
        <span className="font-semibold">게시글 등록</span>
      </header>
      <hr />
      <div className="flex flex-col gap-2">
        <label htmlFor="title" className="text-sm">
          게시글 제목
        </label>
        <input
          {...register("title", {
            required: "제목을 입력해 주세요.",
            minLength: {
              value: 2,
              message: "제목을 2글자 이상 입력해 주세요.",
            },
          })}
          id="title"
          className="p-2 border box-border rounded-2xl"
          placeholder="제목을 입력해 주세요."
        />
        {errors.title ? (
          <span className="text-sm text-red-500">{errors.title.message}</span>
        ) : null}
        <label htmlFor="category" className="text-sm">
          카테고리
        </label>
        <Controller
          name="category"
          control={control}
          rules={{
            required: "카테고리를 선택해 주세요.",
          }}
          render={({ field }) => (
            <CategorySelect
              name={field.name}
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              ref={field.ref}
            />
          )}
        />
        {errors.category ? (
          <span className="text-sm text-red-500">
            {errors.category.message}
          </span>
        ) : null}
      </div>
      <div className="flex justify-center items-center mt-2.5 gap-2.5">
        <button
          type="button"
          onClick={() => reset()}
          className="p-2 border box-border rounded-md flex-1 enabled:hover:cursor-pointer"
        >
          초기화
        </button>
        <button
          type="submit"
          className="p-2 border box-border rounded-md flex-1 enabled:hover:cursor-pointer"
          disabled={
            title.trim().length < 2 || watch("category") === "" || !isValid
          }
        >
          등록
        </button>
      </div>
    </form>
  );
}
