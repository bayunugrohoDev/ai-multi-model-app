"use client";

import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import Image from "next/image";

export default function Home() {
  const { setTheme } = useTheme();
  return (
   <div>
    <h1>Home</h1>
    <Button > test </Button>
    <Button onClick={() => setTheme("dark")} > Dark </Button>
    <Button onClick={() => setTheme("light")} > light </Button>
   </div>
  );
}
