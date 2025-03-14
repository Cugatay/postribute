import { Eye, MousePointerClick } from "lucide-react";
import { api } from "@/trpc/server";
import Link from "next/link";
import PostBadge from "@/components/PostBadge";
import CreatePostButton from "./create-post/CreatePostButton";

export default async function Posts() {
  const posts = await api.page.getDashboard();

  return (
    <>
      <div className="amt-8 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Your Posts</h1>
        <CreatePostButton />
      </div>

      <div className="mt-4 space-y-4">
        {posts.length === 0 && (
          <p className="text-muted-foreground mt-6 text-center text-lg lg:mt-12">
            You don&apos;t have any post yet. Create one to get started!
          </p>
        )}

        {posts.map((post, idx) => {
          const total = post.analytics.reduce(
            (acc, current) => {
              acc.clicks += current.clicks;
              acc.views += current.views;
              return acc;
            },
            { clicks: 0, views: 0 },
          );

          return (
            <Link
              href={`/dashboard/post/?pid=${post.id}`}
              key={idx}
              className="flex w-full flex-col rounded-lg border p-3 shadow-sm sm:p-4"
            >
              <div className="relative flex w-full justify-between">
                <div className="items-center sm:flex">
                  {post.imgUrl ? (
                    <img
                      src={post.imgUrl}
                      alt={post.title}
                      className="aspect-video w-full rounded-md object-cover sm:aspect-auto sm:h-full sm:w-28"
                    />
                  ) : (
                    <div className="aspect-video w-full rounded-md bg-gray-400 object-cover sm:aspect-auto sm:h-full sm:w-28" />
                  )}

                  <div className="mt-2 sm:ml-4 sm:mt-0">
                    <h2 className="w-[calc(100vw-52px)] truncate text-center text-lg font-semibold sm:max-w-xs sm:text-start sm:text-xl md:max-w-sm xl:max-w-3xl">
                      {post.title}
                    </h2>

                    <div className="text-muted-foreground mt-3 flex flex-wrap justify-center gap-4 text-sm sm:justify-start">
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>{total.views.toLocaleString()} views</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MousePointerClick className="h-4 w-4" />
                        <span>{total.clicks.toLocaleString()} Clicks</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute right-2 top-2 flex h-max flex-col items-end justify-between sm:relative lg:right-0 lg:top-0">
                  <PostBadge status={post.status} />

                  {/* <Badge className="h-max rounded-lg bg-green-100 text-green-800 shadow-none hover:bg-green-100"> */}
                  {/*   {post.status} */}
                  {/* </Badge> */}

                  {/* <div className="text-lg"> */}
                  {/*   <span className="text-muted-foreground font-medium">$15/</span> */}
                  {/*   <span className="text-primary font-bold">35</span> */}
                  {/* </div> */}
                </div>
              </div>

              {post.error && (
                <div className="mt-5 w-full rounded-lg border border-red-200 bg-red-100 px-3 py-1.5 font-medium text-red-800">
                  Error: {post.error}
                </div>
              )}
            </Link>
          );
        })}
      </div>
    </>
  );
}
