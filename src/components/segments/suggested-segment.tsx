import { UserPlus } from "lucide-react";
import { Card, CardTitle } from "../ui/card";

export function SuggestedSegment() {
  return (
    <Card className="p-6 mt-5">
      <CardTitle className="flex justify-between items-center">
        <h3>Suggested For You</h3>
        <p className="text-gray-500 text-sm ">See all</p>
      </CardTitle>

      <div>
        <ul className="flex flex-col gap-3">
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full shrink-0 "
            />
            <div className="flex flex-col text-xs text-left justify-center gap-0.5">
              <p className="font-medium">Ulamjadaa</p>
              <p className="text-gray-500">Recently followed</p>
            </div>
            <UserPlus className="bg-gray-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full  shrink-0 "
            />
            <div className="flex flex-col text-xs text-left justify-center gap-0.5">
              <p className="font-medium">Ulamjadaa</p>
              <p className="text-gray-500">Suggested for you</p>
            </div>
            <UserPlus className="bg-purple-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full shrink-0 "
            />
            <div className="flex flex-col text-xs text-left justify-center gap-0.5">
              <p className="font-medium">Ulamjadaa</p>
              <p className="text-gray-500">Suggested for you</p>
            </div>
            <UserPlus className="bg-purple-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full  shrink-0 "
            />
            <div className="flex flex-col text-xs text-left justify-center gap-0.5">
              <p className="font-medium">Ulamjadaa</p>
              <p className="text-gray-500">Suggested for you</p>
            </div>
            <UserPlus className="bg-purple-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full shrink-0 "
            />
            <div className="flex flex-col text-xs text-left justify-center gap-0.5">
              <p className="font-medium">Ulamjadaa</p>
              <p className="text-gray-500">Suggested for you</p>
            </div>
            <UserPlus className="bg-purple-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
        </ul>
      </div>
    </Card>
  );
}
