"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Eye, MousePointerClick, Users } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import UsageData from "./_components/UsageData";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { apiReact } from "@/trpc/react";
import chartConfig from "./_chart-config";

export default function PostPage() {
  const params = useSearchParams();
  const pid = params.get("pid");
  const router = useRouter();
  const { data: post } = apiReact.page.getPost.useQuery(
    { id: pid ?? "" },
    { enabled: !!pid },
  );

  const [activeChart, setActiveChart] =
    useState<keyof typeof chartConfig>("views");

  // const total = useMemo(
  //   () => ({
  //     views: chartData.reduce((acc, curr) => acc + curr.views, 0),
  //     clicks: chartData.reduce((acc, curr) => acc + curr.clicks, 0),
  //   }),
  //   [],
  // );
  const total = useMemo(
    () =>
      post?.analytics.reduce(
        (acc, current) => {
          acc.clicks += current.clicks;
          acc.views += current.views;
          return acc;
        },
        { clicks: 0, views: 0 },
      ),
    [post],
  );

  useEffect(() => {
    if (!pid) {
      router.replace("/dashboard");
    }
  }, [pid, router]);

  if (!post) {
    return null;
  }

  return (
    <>
      <Card className="flex-1">
        <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
          <div className="flex flex-1 items-center p-4">
            {post.imgUrl ? (
              <img
                src={post.imgUrl}
                alt={post.title}
                className="h-full w-28 rounded-md object-cover"
              />
            ) : (
              <div className="h-full w-28 rounded-md bg-gray-400 object-cover" />
            )}

            <div className="ml-4">
              <CardTitle className="max-w-52 truncate text-sm lg:max-w-3xl">
                {post.title}
              </CardTitle>
              <div className="text-muted-foreground mt-3 hidden flex-wrap gap-4 text-sm md:flex">
                <div className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  <span>{total?.views} Views</span>
                </div>
                <div className="flex items-center gap-1">
                  <MousePointerClick className="h-4 w-4" />
                  <span>{total?.clicks} Clicks</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center">
            <div className="mr-4 hidden flex-col items-center md:flex">
              <div className="mt-1 flex items-center gap-1">
                <span className="text-2xl">
                  <span className="text-muted-foreground font-medium">
                    ${post.usage}/
                  </span>
                  <span className="text-primary font-bold">{post.budget}</span>
                </span>
              </div>
              <div className="mt-2 w-28">
                <Progress
                  value={(100 * post.usage) / post.budget}
                  className="h-2 w-full"
                />
              </div>
            </div>

            {["views", "clicks"].map((key) => {
              const chart = key as keyof typeof chartConfig;
              return (
                <button
                  key={chart}
                  data-active={activeChart === chart}
                  className="data-[active=true]:bg-primary/10 relative z-30 flex h-28 w-32 flex-1 flex-col items-center justify-center gap-1 border-t text-left even:border-l sm:border-l sm:border-t-0"
                  onClick={() => setActiveChart(chart)}
                >
                  {key === "clicks" && total?.clicks === 0 ? (
                    <Popover>
                      <PopoverTrigger asChild>
                        <div className="border-primary text-primary absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full border text-xs font-semibold">
                          ?
                        </div>
                      </PopoverTrigger>
                      <PopoverContent
                        className="w-max bg-black/70 text-white backdrop-blur-md"
                        side="bottom"
                      >
                        <p className="text-base font-semibold">
                          Why my click count is zero?
                        </p>
                        <p className="mt-2 max-w-xs text-sm md:max-w-sm">
                          If you haven&apos;t added the analytics tool we
                          provide for you, it&apos;s natural to see your click
                          count as zero since we&apos;re not able to follow it
                          without our analytics script. But don&apos;t be
                          afraid, your click count is not zero in reality
                        </p>
                      </PopoverContent>
                    </Popover>
                  ) : null}
                  <span className="text-muted-foreground text-center text-sm font-medium">
                    {chartConfig[chart].label}
                  </span>
                  <span className="text-primary text-2xl font-bold leading-none md:text-3xl">
                    {total?.[key as keyof typeof total].toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>
        </CardHeader>

        <UsageData analytics={post.analytics} activeChart={activeChart} />
      </Card>

      <Card className="my-4 flex-1 md:hidden">
        <CardHeader>
          <CardTitle className="text-center text-xl">Budget</CardTitle>
        </CardHeader>

        <CardContent className="-mt-2 flex items-center space-x-3">
          <p className="text-xl font-bold">${post.usage}</p>
          <Progress
            value={(100 * post.usage) / post.budget}
            className="h-2 flex-1"
          />
          <p className="text-primary text-xl font-bold">${post.budget}</p>
        </CardContent>
      </Card>
    </>
  );
}
