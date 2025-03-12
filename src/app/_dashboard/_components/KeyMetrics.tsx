"use client";

import DatePicker from "@/components/DatePicker";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function KeyMetrics() {
  return (
    <>
      {/* <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center"> */}
      {/*   <div> */}
      {/*     <h1 className="text-2xl font-bold tracking-tight">Key Metrics</h1> */}
      {/*     <p className="text-muted-foreground mt-1 text-sm"> */}
      {/*       Aug 13, 2023 - Today */}
      {/*     </p> */}
      {/*   </div> */}
      {/*   <DatePicker /> */}
      {/* </div> */}

      {/* <div className="mt-4 grid grid-cols-3 gap-6"> */}
      <div className="w-full max-w-64 space-y-6">
        {[
          "Total Views",
          "Unique Visitors",
          "Reactions",
          // "Avg. Time on Page",
        ].map((metric, idx) => (
          <Card key={idx} className="shadow-none">
            <CardHeader className="pb-4">
              <CardTitle className="text-muted-foreground font-medium">
                {metric}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="text-2xl font-bold">7,265</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
