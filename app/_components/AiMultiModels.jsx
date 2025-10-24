import React from "react";
import AiModelList from "../shared/AIModelList";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/@/components/ui/select";
import { Switch } from "@/@/components/ui/switch";
import { Button } from "@/components/ui/button";
export const AiMultiModels = () => {
  const [aiModelList, setAiModelList] = React.useState(AiModelList);

  const onToggleModel = (modelName) => {
    const updatedModels = aiModelList.map((model) => {
      if (model.model === modelName) {
        return { ...model, enable: !model.enable };
      }
      return model;
    });
    setAiModelList(updatedModels);
  };

  return (
    <div className="flex flex-1 h-[75vh] borber-b">
      {aiModelList.map((model) => (
        <div
          key={model.model}
          className="flex flex-col border-r h-full w-[400px]"
        >
          <div className="flex items-center gap-2 mr-4 p-2 border-b">
            <Image src={model.icon} alt={model.model} width={24} height={24} />

            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder={model.model} />
              </SelectTrigger>
              <SelectContent>
                {model.subModel.map((sub) => (
                  <SelectItem key={sub.id} value={sub.id}>
                    {sub.name}
                  </SelectItem>
                ))}
              </SelectContent>

              <Switch
                checked={model.enable}
                onCheckedChange={() => onToggleModel(model.model)}
              />
            </Select>
          </div>

          {model.premium && (
            <div className="flex justify-center items-center h-full">
              <Button>Upgrade to unlock</Button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
