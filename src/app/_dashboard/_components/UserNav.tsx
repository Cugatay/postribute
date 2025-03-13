"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useUIStore from "@/stores/ui.store";
import { apiReact } from "@/trpc/react";
import { BadgeCent, LogOut } from "lucide-react";
import { type Session } from "next-auth";
import { signOut, useSession } from "next-auth/react";

// interface IProps {
//   session: Session;
// }

export default function UserNav() {
  const { setIsBuyCreditModalOpen } = useUIStore();

  const { data: session } = useSession();
  const { data: credit } = apiReact.user.getCredits.useQuery();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="flex outline-none">
          <div className="mr-2 text-right">
            <p className="text-sm font-semibold">
              {session?.user.name ?? session?.user.email ?? "..."}
            </p>
            <p className="text-muted-foreground text-xs font-medium">
              Credit: ${credit ?? "..."}
            </p>
          </div>

          <Avatar className="h-8 w-8">
            <AvatarImage src="/avatars/01.png" alt="@shadcn" />
            <AvatarFallback className="bg-primary text-sm text-white">
              {(session?.user.name ?? session?.user.email ?? "")[0]}
            </AvatarFallback>
          </Avatar>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">
              {session?.user.name}
            </p>
            <p className="text-muted-foreground text-xs leading-none">
              {session?.user.email}
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => setIsBuyCreditModalOpen(true)}
            className="hover:!bg-primary/20 cursor-pointer"
          >
            <BadgeCent className="h-4 w-4" />
            Get Credit
          </DropdownMenuItem>
          {/* <DropdownMenuItem className="hover:!bg-primary/20 cursor-pointer"> */}
          {/*   Billing */}
          {/* </DropdownMenuItem> */}
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() => signOut()}
          className="hover:!bg-primary/20 cursor-pointer"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
