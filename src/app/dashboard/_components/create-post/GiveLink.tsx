import GoogleTrack from "@/components/GoogleTrack";
import { cn } from "@/lib/utils";
import { LinkIcon } from "lucide-react";

interface IProps {
  link: string;
  setLink: (s: string) => void;
}

export default function GiveLink({ link, setLink }: IProps) {
  return (
    <div>
      <GoogleTrack eventName="create-post-1" />

      <div className="relative flex items-center">
        <div
          className={cn(
            "text-muted-foreground pointer-events-none absolute flex items-center font-medium transition-opacity",
            link.length > 0 && "opacity-0",
          )}
        >
          <LinkIcon className="mr-1 h-4 w-4" />
          Link of your content
        </div>
        <input
          id="link"
          autoComplete="off"
          className="focus:border-primary border-muted-foreground h-10 w-full border-b font-medium outline-none transition-colors duration-200"
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />
      </div>
    </div>
  );
}
