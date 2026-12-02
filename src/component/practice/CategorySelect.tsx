interface CategorySelectProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  ref: React.Ref<HTMLSelectElement>;
}

export default function CategorySelect({
  name,
  value,
  onChange,
  onBlur,
  ref,
}: CategorySelectProps) {
  return (
    <select
      name={name}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
      ref={ref}
      className="py-2 rounded-[14px]"
    >
      <option value="">카테고리를 선택해 주세요.</option>
      <option value="notice">공지사항</option>
      <option value="free">자유 게시판</option>
      <option value="question">질문 게시판</option>
    </select>
  );
}
