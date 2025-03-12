import { db } from "@/server/db";

interface IAnalytic {
  // id: number;
  postId: string;
  createdAt: Date;
  views: number;
  clicks: number;
}

export async function POST(request: Request) {
  const res = (await request.json()) as { postId: string };
  if (!res.postId) {
    return Response.json(
      { error: "postId is empty" },
      {
        status: 400,
        headers: {
          "Access-Control-Allow-Origin": "*",
          // "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Methods": "POST",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        },
      },
    );
  }

  // const latestAnalytic = await db.postAnalytic.findFirst({
  const latestAnalytic = (
    await db.postAnalytic.findMany({
      where: {
        postId: res.postId,
        post: { status: { equals: "live" } },
      },
      orderBy: {
        id: "desc",
      },
      take: 1,
    })
  )[0];

  if (!latestAnalytic) {
    return Response.json(
      { err: "Post is not found" },
      {
        status: 404,
        headers: {
          "Access-Control-Allow-Origin": "*",
          // "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
          "Access-Control-Allow-Methods": "POST",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        },
      },
    );
  }

  const now = new Date();
  const diffMs = now.getTime() - latestAnalytic.createdAt.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours === 0) {
    await db.postAnalytic.update({
      where: {
        id: latestAnalytic.id,
      },
      data: {
        clicks: {
          increment: 1,
        },
      },
    });
  } else {
    const newAnalytics: IAnalytic[] = [];

    for (let i = 1; i <= diffHours; i++) {
      const newCreatedAt = new Date(latestAnalytic.createdAt);
      newCreatedAt.setHours(latestAnalytic.createdAt.getHours() + i);

      newAnalytics.push({
        createdAt: newCreatedAt,
        clicks: i === diffHours ? 1 : 0,
        views: 0,
        postId: res.postId,
      });
    }

    await db.postAnalytic.createMany({
      data: newAnalytics,
    });
  }

  return Response.json(
    { ok: true },
    {
      status: 200,
      headers: {
        "Access-Control-Allow-Origin": "*",
        // "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
        "Access-Control-Allow-Methods": "POST",
        "Access-Control-Allow-Headers": "Content-Type, Authorization",
      },
    },
  );
}
