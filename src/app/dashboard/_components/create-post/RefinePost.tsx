import GoogleTrack from "@/components/GoogleTrack";
import { cn } from "@/lib/utils";

interface IProps {
  title: string;
  imgUrl?: string;
  setTitle: (s: string) => void;
}

export default function RefinePost({ title, imgUrl, setTitle }: IProps) {
  return (
    <div className="flex flex-col items-center">
      <GoogleTrack eventName="create-post-2" />

      {imgUrl ? (
        <img
          src={imgUrl}
          alt={title}
          className="w-full rounded-2xl object-cover"
        />
      ) : (
        <div className="aspect-video w-full rounded-xl bg-gray-400" />
      )}

      <div className="relative mt-4 flex w-full items-center">
        <div
          className={cn(
            "text-muted-foreground pointer-events-none absolute flex items-center font-medium transition-opacity",
            title.length > 0 && "opacity-0",
          )}
        >
          Title
        </div>
        <input
          id="link"
          className="focus:border-primary border-muted-foreground h-10 w-full border-b font-medium outline-none transition-colors duration-200"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>
    </div>
  );
}
