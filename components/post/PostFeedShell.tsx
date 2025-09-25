import { ReactNode } from "react";

interface PostFeedShellProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function PostFeedShell({
  title,
  description,
  children,
}: PostFeedShellProps) {
  return (
    <>
      <section className="bg-white border-b">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex items-center">
            <div>
              <h1 className="text-2xl font-bold">{title}</h1>
              <p className="text-sm text-gray-600">{description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="my-8">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col gap-4">{children}</div>
        </div>
      </section>
    </>
  );
}
