import { useState, useRef, useEffect } from "react";
import { Eye, MousePointerClick } from "lucide-react";
import { apiReact } from "@/trpc/react";
import GoogleTrack from "./GoogleTrack";

interface IProps {
  budgetValue: string;
  setBudgetValue: (n: string) => void;
}

export default function BudgetLimit({ budgetValue, setBudgetValue }: IProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: reach, isLoading } = apiReact.post.calculateReach.useQuery(
    { value: parseInt(budgetValue) },
    { enabled: budgetValue.length > 0 && parseInt(budgetValue) >= 35 },
  );

  useEffect(() => {
    if (spanRef.current && inputRef.current) {
      const newWidth = spanRef.current.offsetWidth;
      inputRef.current.style.width = `${newWidth}px`;
    }
  }, [budgetValue]);

  return (
    <div className="flex flex-col items-center">
      <GoogleTrack eventName="create-post-4" />

      <div
        className="flex w-full cursor-text items-center justify-center text-5xl font-bold"
        onClick={() => inputRef.current?.focus()}
      >
        <span
          ref={spanRef}
          className="invisible absolute left-0 top-0 whitespace-nowrap p-0"
        >
          {budgetValue || "\u00A0"}
        </span>
        <span className="text-muted-foreground">$</span>
        <input
          ref={inputRef}
          type="text"
          value={budgetValue}
          onChange={(e) => {
            const val = e.target.value;
            if (
              (/^\d+$/.test(val) &&
                parseInt(val) < 9999999999 &&
                val !== "0") ||
              val === ""
            ) {
              setBudgetValue(e.target.value);

              // if (parseInt(val) < 35) {
              //   setError("This is too low. Your budget should be at least $30");
              // } else if (parseInt(val) > 600) {
              //   setError(
              //     "This is too high. We don't suggest you to spend more than $600",
              //   );
              // } else {
              //   setError("");
              // }
            }
          }}
          className="bg-transparent text-start outline-none transition-all duration-300"
        />
      </div>

      <div className="text-muted-foreground mt-4 flex flex-wrap items-center justify-center gap-6 text-base">
        <div className="flex items-center gap-1">
          <Eye className="h-4 w-4" />
          <span>
            ~{isLoading ? "..." : reach?.views.toLocaleString()} Views
          </span>
        </div>
        {/* <div className="flex items-center gap-1"> */}
        {/*   <MousePointerClick className="h-4 w-4" /> */}
        {/*   <span> */}
        {/*     ~{isLoading ? "..." : reach?.clicks.toLocaleString()} Clicks */}
        {/*   </span> */}
        {/* </div> */}
      </div>

      {/* <div */}
      {/*   className={cn( */}
      {/*     "text-center text-red-500 transition-all", */}
      {/*     error ? "mt-3 h-6" : "mt-0 h-0", */}
      {/*   )} */}
      {/* > */}
      {/*   {error} */}
      {/* </div> */}
    </div>
  );
}
