import { ScrollArea } from "../ui/scroll-area";
import { Card } from "../ui/card";
import { ScrollBar } from "../ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { AvatarBadge } from "../ui/avatar";
import { PlusIcon } from "lucide-react";

export function StorySegment() {
  return (
    <Card className="pt-4 pb-4 pl-2 max-h-max">
      <ScrollArea className="w-full">
        <ul className="flex items-center gap-3  pb-2">
          <li className="flex flex-col items-center shrink-0">
            <Avatar className="relative p-0.5">
              <AvatarImage
                src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
                alt="profile picture"
                className="h-18 w-18 rounded-full  border-2 p-0.5"
              />
              <AvatarFallback>PP</AvatarFallback>
              <AvatarBadge className="bg-purple-500">
                <PlusIcon className="h-5 w-5 stroke-white" />
              </AvatarBadge>
            </Avatar>
            <p className="text-sm">Your story</p>
          </li>
          <li className="flex flex-col items-center shrink-0">
            <div className="p-0.5 rounded-full bg-linear-to-b from-green-700 via-blue-800 to-purple-700">
              <img
                src="https://i.guim.co.uk/img/media/327aa3f0c3b8e40ab03b4ae80319064e401c6fbc/377_133_3542_2834/master/3542.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=34d32522f47e4a67286f9894fc81c863"
                alt="profile picture"
                className="h-18 w-18 rounded-full border-2 "
              />
            </div>
            <p className="text-sm">macarony</p>
          </li>
          <li className="flex flex-col items-center shrink-0">
            <div className="p-0.5 rounded-full bg-linear-to-b from-green-700 via-blue-800 to-purple-700">
              <img
                src="https://i.guim.co.uk/img/media/327aa3f0c3b8e40ab03b4ae80319064e401c6fbc/377_133_3542_2834/master/3542.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=34d32522f47e4a67286f9894fc81c863"
                alt="profile picture"
                className="h-18 w-18 rounded-full border-2 "
              />
            </div>
            <p className="text-sm">macarony</p>
          </li>
          <li className="flex flex-col items-center shrink-0">
            <div className="p-0.5 rounded-full bg-linear-to-b from-green-700 via-blue-800 to-purple-700">
              <img
                src="https://i.guim.co.uk/img/media/327aa3f0c3b8e40ab03b4ae80319064e401c6fbc/377_133_3542_2834/master/3542.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=34d32522f47e4a67286f9894fc81c863"
                alt="profile picture"
                className="h-18 w-18 rounded-full border-2 "
              />
            </div>
            <p className="text-sm">macarony</p>
          </li>
          <li className="flex flex-col items-center shrink-0">
            <div className="p-0.5 rounded-full bg-linear-to-b from-green-700 via-blue-800 to-purple-700">
              <img
                src="https://i.guim.co.uk/img/media/327aa3f0c3b8e40ab03b4ae80319064e401c6fbc/377_133_3542_2834/master/3542.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=34d32522f47e4a67286f9894fc81c863"
                alt="profile picture"
                className="h-18 w-18 rounded-full border-2 "
              />
            </div>
            <p className="text-sm">macarony</p>
          </li>
          <li className="flex flex-col items-center shrink-0">
            <div className="p-0.5 rounded-full bg-linear-to-b from-green-700 via-blue-800 to-purple-700">
              <img
                src="https://i.guim.co.uk/img/media/327aa3f0c3b8e40ab03b4ae80319064e401c6fbc/377_133_3542_2834/master/3542.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=34d32522f47e4a67286f9894fc81c863"
                alt="profile picture"
                className="h-18 w-18 rounded-full border-2 "
              />
            </div>
            <p className="text-sm">macarony</p>
          </li>
          <li className="flex flex-col items-center shrink-0">
            <div className="p-0.5 rounded-full bg-linear-to-b from-green-700 via-blue-800 to-purple-700">
              <img
                src="https://i.guim.co.uk/img/media/327aa3f0c3b8e40ab03b4ae80319064e401c6fbc/377_133_3542_2834/master/3542.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=34d32522f47e4a67286f9894fc81c863"
                alt="profile picture"
                className="h-18 w-18 rounded-full border-2 "
              />
            </div>
            <p className="text-sm">macarony</p>
          </li>
        </ul>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </Card>
  );
}
