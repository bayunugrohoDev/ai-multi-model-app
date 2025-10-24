import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import React from "react";

export const AppHeader = () => {
  return (
    <div className="p-3 shadow flex justify-between items-center w-full">
      <SidebarTrigger />
      <Button>Sign in</Button>
    </div>
  );
};
