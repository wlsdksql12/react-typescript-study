import { z } from "zod";

export const userReviewSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  age: z.number().nullable(),
  gender: z.string(),
  email: z.email(),
});

export type userReviewData = z.infer<typeof userReviewSchema>;

export const userListReviewSchema = z.object({
  users: z.array(userReviewSchema),
  limit: z.number(),
  skip: z.number(),
  total: z.number(),
});

export type userListReviewData = z.infer<typeof userListReviewSchema>;

export const userCreateReviewSchema = z.object({
  firstName: z.string().trim().min(2, "이름을 2글자 이상 입력해 주세요."),
  lastName: z.string().trim().min(1, "이름을 1글자 이상 입력해 주세요."),
  email: z.email("이메일 형식으로 입력해 주세요."),
  age: z
    .number()
    .min(18, "18세 이상부터 회원 등록이 가능합니다.")
    .max(100, "100세 이하까지 회원 등록이 가능합니다.")
    .nullable(),
  gender: z.string().trim().min(1, "성별을 선택해 주세요."),
});

export type userCreateReviewData = z.infer<typeof userCreateReviewSchema>;

export const userEditReviewSchema = z.object({
  editFirstName: z.string().trim().min(2, "이름을 2글자 이상 입력해 주세요."),
  editLastName: z.string().trim().min(1, "이름을 1글자 이상 입력해 주세요."),
  editEmail: z.email("이메일 형식으로 입력해 주세요."),
  editAge: z
    .number()
    .min(18, "18세 이상부터 회원 등록이 가능합니다.")
    .max(100, "100세 이하까지 회원 등록이 가능합니다.")
    .nullable(),
  editGender: z.string().trim().min(1, "성별을 선택해 주세요."),
});

export type userEditReviewData = z.infer<typeof userEditReviewSchema>;
