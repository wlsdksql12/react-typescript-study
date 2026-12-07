// function isStringArray(data: unknown): data is string[] {
//   return Array.isArray(data) && data.every(isItem);
// }

// function isItem(data: unknown): data is string {
//   return typeof data === "string";
// }

// function noralizeNames(data: unknown): string[] {
//   if (!isStringArray(data)) {
//     return [];
//   }

//   const name = data.map((prev) => prev.trim());

//   return name.filter((prev) => prev !== "");
// }

// function getFirstKeyword(data: unknown): string {
//   if (!isStringArray(data)) {
//     return "잘못된 입력";
//   }

//   const item = data
//     .map((prev) => prev.trim())
//     .filter((prev) => prev !== "")
//     .find((prev) => typeof prev === "string");

//   return item ?? "검색어 없음";
// }

export default function TypeGuard() {}

TypeGuard();
