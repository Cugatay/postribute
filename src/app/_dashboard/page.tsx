import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import KeyMetrics from "./_components/KeyMetrics";
import Posts from "./_components/Posts";

export default function DashboardPage() {
  return (
    <main className="flex-1 overflow-auto p-6">
      {/* <KeyMetrics /> */}
      <Posts />
    </main>
  );
}
