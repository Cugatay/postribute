import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Eye, MessageCircle, MousePointerClick, Users } from "lucide-react";

// <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">
//    Scheduled
//  </Badge>
//
// <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
//  Draft
// </Badge>

export default function Posts() {
  return (
    <>
      <div className="amt-8 flex items-center justify-between">
        {/* <h1 className="text-2xl font-bold tracking-tight">Recent Posts</h1> */}
        <h1 className="text-2xl font-bold tracking-tight">Your Posts</h1>
        <Button className="bg-blue-600 hover:bg-blue-700">
          Create New Post
        </Button>
      </div>

      <div className="mt-4 space-y-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="flex justify-between rounded-lg border p-4 shadow-sm"
          >
            <div className="flex items-center">
              <img
                src="https://miro.medium.com/v2/da:true/0*mPBG9nr2Zpxs5MuJ"
                alt="Content marketing"
                className="h-20 w-28 rounded-md object-cover"
              />

              <div className="ml-4">
                <h2 className="text-xl font-semibold">
                  10 Tips for Effective Content Marketing
                </h2>

                <div className="text-muted-foreground mt-3 flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>2,345 views</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>156 Visitors</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>3 comments</span>
                  </div>
                </div>
              </div>
            </div>

            <Badge className="h-max rounded-lg bg-green-100 text-green-800 shadow-none hover:bg-green-100">
              Published
            </Badge>
          </div>
        ))}
      </div>
    </>
  );
}
