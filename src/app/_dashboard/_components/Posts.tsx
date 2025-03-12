import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, MousePointerClick, Users } from "lucide-react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import CreatePost from "./create-post";
import { api } from "@/trpc/server";
import Link from "next/link";
import PostBadge from "@/components/PostBadge";

// <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
//    Scheduled
//  </Badge>
//
// <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
//  Draft
// </Badge>

export default async function Posts() {
  const posts = await api.page.getDashboard();

  return (
    <>
      <div className="amt-8 flex items-center justify-between">
        {/* <h1 className="text-2xl font-bold tracking-tight">Recent Posts</h1> */}
        <h1 className="text-2xl font-bold tracking-tight">Your Posts</h1>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Create New Post
            </Button>
          </DialogTrigger>

          <CreatePost />
        </Dialog>
      </div>

      <div className="mt-4 space-y-4">
        {posts.length === 0 && (
          <p className="text-muted-foreground mt-12 text-center text-lg">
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
              className="relative flex justify-between rounded-lg border p-3 shadow-sm lg:h-28 lg:p-4"
            >
              <div className="items-center lg:flex">
                <img
                  src={post.imgUrl}
                  alt={post.title}
                  className="aspect-video w-full rounded-md object-cover lg:aspect-auto lg:h-full lg:w-28"
                />

                <div className="mt-2 lg:ml-4 lg:mt-0">
                  <h2 className="text-center text-lg font-semibold lg:text-start lg:text-xl">
                    {post.title}
                  </h2>

                  <div className="text-muted-foreground mt-3 flex flex-wrap justify-center gap-4 text-sm lg:justify-start">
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

              <div className="absolute right-0 top-0 flex h-max flex-col items-end justify-between lg:relative">
                <PostBadge status={post.status} />

                {/* <Badge className="h-max rounded-lg bg-green-100 text-green-800 shadow-none hover:bg-green-100"> */}
                {/*   {post.status} */}
                {/* </Badge> */}

                {/* <div className="text-lg"> */}
                {/*   <span className="text-muted-foreground font-medium">$15/</span> */}
                {/*   <span className="text-primary font-bold">35</span> */}
                {/* </div> */}
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
