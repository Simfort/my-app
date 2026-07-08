import { HTMLAttributes } from "react";

export default function InputProfile({
  title,
  type,
  placeholder,
  value,
  onChange,
  className,
  ...props
}: {
  title: string;
  type: "email" | "username";
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
} & HTMLAttributes<HTMLInputElement>) {
  const id = type;
  return (
    <label
      htmlFor={id}
      className="relative flex items-start focus-within:[&>h5]:text-primary">
      <h5 className="absolute left-5 -top-2 bg-background px-1 text-[12px] text-light-foreground/50 rounded-full transition-colors duration-200">
        {title}
      </h5>
      <input
        id={id}
        type={type === "email" ? "email" : "text"}
        name={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...props}
        required
        className={` border-foreground bg-background rounded-lg border px-5 py-2 outline-none transition-colors duration-200 focus:border-primary ${className}`}
      />
    </label>
  );
}
