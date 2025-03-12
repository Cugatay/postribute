"use client";

import {
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import GiveLink from "./GiveLink";
import RefinePost from "./RefinePost";
import BudgetLimit from "./BudgetLimit";
import { useState } from "react";
import { apiReact } from "@/trpc/react";
import CheckAnalytics from "./CheckAnalytics";
import { TRPCClientError } from "@trpc/client";
import { type TRPCError } from "@trpc/server";

export default function CreatePost() {
  const { mutateAsync: getOG } = apiReact.post.getOG.useMutation();
  const { mutateAsync: createPost } = apiReact.post.createPost.useMutation();
  const { mutateAsync: checkScriptIncluded } =
    apiReact.post.checkScriptIncluded.useMutation();

  const [step, setStep] = useState(1);
  const [link, setLink] = useState("");
  const [title, setTitle] = useState("");
  const [budgetValue, setBudgetValue] = useState("35");
  const [imgUrl, setImgUrl] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <DialogContent className="outline-none sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle className="text-center text-xl">
          {step !== 4 ? "Create New Post" : "Choose Your Budget"}
        </DialogTitle>
      </DialogHeader>
      <form
        onSubmit={async (e) => {
          e.preventDefault();

          setIsLoading(true);
          setError("");

          try {
            if (step === 1) {
              const og = await getOG({ link });
              setTitle(og.title ?? "");
              setImgUrl(og.image ?? "");
            } else if (step === 3) {
              await checkScriptIncluded({ link });
            } else if (step === 4) {
              await createPost({
                title,
                link,
                budget: parseInt(budgetValue),
                imgUrl: imgUrl ?? "",
              });
              window.location.reload();
              return;
            }
          } catch (_err) {
            if (_err instanceof TRPCClientError) {
              let err: typeof _err | TRPCError = _err;
              try {
                const parsed = JSON.parse(err.message) as TRPCError[];
                if (parsed.length) {
                  err = parsed[0]!;
                }
              } catch { }

              // setError((err.shape as { message: string }).message);
              console.log({ err });
              setError(err.message);
              setIsLoading(false);
              return;
            }
          }

          setStep((s) => s + 1);
          setIsLoading(false);
        }}
      >
        <div className="mb-8 mt-4">
          {step === 1 ? (
            <GiveLink link={link} setLink={setLink} />
          ) : step === 2 ? (
            <RefinePost title={title} imgUrl={imgUrl} setTitle={setTitle} />
          ) : step === 3 ? (
            <CheckAnalytics />
          ) : (
            <BudgetLimit
              budgetValue={budgetValue}
              setBudgetValue={setBudgetValue}
            />
          )}
          <div className="mt-4 text-center font-medium text-red-500">
            {error}
          </div>
        </div>

        <DialogFooter>
          <Button
            disabled={isLoading}
            className="h-10 w-full transition-opacity disabled:opacity-50"
            type="submit"
          >
            {step === 4 ? "Complete" : step === 3 ? "Check" : "Next"}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
