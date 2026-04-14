import type { ReactNode, MouseEvent } from "react";

export type Props = {
  content: ReactNode;
  action?: (e: MouseEvent) => void;
  className?: string
};

export function Button({ content, action, className }: Props) {
  return (
    <button
      onClick={action}
      className={`px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow hover:bg-blue-600 transition duration-200 ${className} ?? ""`}
    >
      {content}
    </button>
  );
}
