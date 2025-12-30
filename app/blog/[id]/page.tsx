import { Suspense } from "react";

const BlogEntry = async ({ id }: { id: Promise<string> }) => {
  return <div>This is blog #{await id}</div>;
};

export default function BlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      <main>
        <Suspense fallback={<div>Loading blog...</div>}>
          <BlogEntry id={params.then(({ id }) => id)} />
        </Suspense>
      </main>
    </div>
  );
}
