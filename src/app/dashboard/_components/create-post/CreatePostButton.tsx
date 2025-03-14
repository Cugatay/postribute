"use client";

import { Button } from "@/components/ui/button";
// import emitGAEventForOnce from "@/lib/firstGAEmit";
import useUIStore from "@/stores/ui.store";

export default function CreatePostButton() {
  const { setIsCreatePostModalOpen } = useUIStore();

  return (
    <Button
      onClick={() => {
        // emitGAEventForOnce("pressed-create-new-post");
        setIsCreatePostModalOpen(true);
      }}
      className="bg-blue-600 hover:bg-blue-700"
    >
      Create New Post
    </Button>
  );
}
