import { Button } from "@/components/ui/button";
import { Mic, Send } from "lucide-react";
import React from "react";
import { AiMultiModels } from "./AiMultiModels";

export const ChatInputBox = () => {
  return (
    <div>
      <div>
        <AiMultiModels />
      </div>
      <div className="fixed bottom-0 left-0 w-full p-4 justify-center flex bg-white">
        <div className="w-full border rounded-lg shadwow-lg max-w-2xl p-4 flex items-center gap-2">
          <input
            placeholder="Type your message here..."
            className="w-full border-none outline-none"
          />
          <div className="flex justify-between items-center gap-2 mt-3">
            <Button size={"icon"}>
              <Mic />
            </Button>
            <Button size={"icon"}>
              <Send />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
