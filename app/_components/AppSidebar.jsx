"use client";

import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Plus, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";

export function AppSidebar() {
  const { theme, setTheme } = useTheme();

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="p-3">
          <div className=" gap-2 flex items-center justify-between">
            <Image src={"/next.svg"} alt="logo" width={120} height={100} />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              <SunIcon />
            </Button>
          </div>

          <Button className="mt-4 w-full" fullWidth>
            <Plus />
            New Chat{" "}
          </Button>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <h2 className="font-bold text-lg">Chat</h2>
          <p className="text-gray-500 text-sm">
            sign in to chat with multiple AI models
          </p>
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter>
        <div className="p-3 mb-10">
          <Button fullWidth className={"w-full"}>
            Sign in / Sign up
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
