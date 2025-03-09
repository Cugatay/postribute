import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-48 border-t py-12">
      <div className="container">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <Link href="/" className="flex items-center">
              <span className="text-xl font-bold text-blue-600">
                Postribute
              </span>
            </Link>
            <p className="text-muted-foreground mt-2 text-sm">
              © {new Date().getFullYear()} Postribute. All rights reserved.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="font-medium">Get Best Practices</h3>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="max-w-sm"
              />
              <Button>Subscribe</Button>
            </div>
            <p className="text-muted-foreground text-sm">
              Get the best advice to deliver your content via joining our
              newsletter.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
