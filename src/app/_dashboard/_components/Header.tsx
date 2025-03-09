import { Bell, Menu, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function DashboardHeader() {
  return (
    <header className="flex h-16 items-center justify-between border-b px-6">
      <div className="flex items-center gap-4 md:hidden">
        <Button variant="ghost" size="icon">
          <Menu className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold text-blue-600">SharePulse</h1>
      </div>

      <div className="hidden md:flex md:flex-1 md:items-center md:gap-4">
        <div className="relative w-full max-w-md">
          <Search className="text-muted-foreground absolute left-2.5 top-2.5 h-4 w-4" />
          <Input
            type="search"
            placeholder="Search..."
            className="bg-muted w-full pl-8 md:w-[300px] lg:w-[400px]"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-blue-600" />
        </Button>

        <div className="bg-primary flex h-8 w-8 items-center justify-center rounded-full text-sm text-white">
          {/* {(session.user.name ?? session.user.email ?? "U")[0]} */}W
        </div>
      </div>
    </header>
  );
}
