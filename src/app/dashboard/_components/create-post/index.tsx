"use client";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import GiveLink from "./GiveLink";
import RefinePost from "./RefinePost";
import { type ReactNode, useState } from "react";
import { apiReact } from "@/trpc/react";
import CheckAnalytics from "./CheckAnalytics";
import { TRPCClientError } from "@trpc/client";
import { type TRPCError } from "@trpc/server";
import { TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";
import BudgetLimit from "@/components/BudgetLimit";
import useUIStore from "@/stores/ui.store";

export default function CreatePost() {
  const {
    isCreatePostModalOpen,
    setIsCreatePostModalOpen,
    setIsBuyCreditModalOpen,
  } = useUIStore();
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
  const [error, setError] = useState<ReactNode>("");
  const [warning, setWarning] = useState<ReactNode>("");

  return (
    <Dialog
      open={isCreatePostModalOpen}
      onOpenChange={(open) => setIsCreatePostModalOpen(open)}
    >
      <DialogContent className="w-[calc(100vw-16px)] rounded-lg outline-none sm:max-w-[425px]">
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

                if (!og.image && !warning) {
                  setWarning(
                    <div>
                      Couldn&apos;t find an og:image meta tag in your website.
                      This means that no picture will be shown to your audience,
                      which decreases visibility and click rates. You can learn
                      more about Open Graph from{" "}
                      <a
                        className="text-primary"
                        target="_blank"
                        href="https://ahrefs.com/blog/open-graph-meta-tags/"
                      >
                        here.
                      </a>
                    </div>,
                  );

                  setStep((s) => s + 1);
                  setIsLoading(false);
                  return;
                }
              } else if (step === 3) {
                try {
                  await checkScriptIncluded({ link });
                } catch {
                  if (!warning) {
                    setWarning(
                      "Couldn't find analytics in your website. Continuing without it will make it hard to analyze your success",
                    );
                    setIsLoading(false);
                    return;
                  }
                }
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
                if (err.message.includes("credit is insufficient")) {
                  setError(
                    <div>
                      {err.message}{" "}
                      <button
                        className="text-primary"
                        onClick={() => {
                          setIsCreatePostModalOpen(false);
                          setIsBuyCreditModalOpen(true);
                        }}
                      >
                        Buy Credit
                      </button>
                    </div>,
                  );
                } else {
                  setError(err.message);
                }
                setIsLoading(false);
                return;
              }
            }

            setWarning("");
            setStep((s) => s + 1);
            setIsLoading(false);
          }}
        >
          <div className="mb-4 mt-4">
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
            {warning && (
              <div className="mt-4 flex w-full items-center rounded-lg border border-yellow-400 bg-yellow-100 p-2 font-medium text-yellow-500">
                <TriangleAlert className="h-5 w-5 flex-shrink-0" />
                <span className="ml-2 text-sm">
                  {/*  */}
                  {warning}
                </span>
              </div>
            )}

            <div className="mt-4 text-center font-medium text-red-500">
              {error}
            </div>
          </div>

          <DialogFooter>
            <Button
              disabled={isLoading}
              className={cn(
                "h-10 w-full border transition-all duration-300 disabled:opacity-50",
                warning
                  ? "border-primary text-primary bg-transparent hover:bg-transparent"
                  : "bg-primary border-transparent text-white",
              )}
              type="submit"
            >
              {step === 4
                ? "Complete"
                : step === 3
                  ? warning
                    ? "Continue Without Analytics"
                    : "Check"
                  : "Next"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
