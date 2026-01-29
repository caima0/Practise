import { UserPlus } from "lucide-react";
import { Card, CardTitle } from "../ui/card";

export function ActivitySegment() {
  return (
    <Card className="p-6 ">
      <CardTitle className="flex justify-between items-center">
        <h3>Activity</h3>
        <p className="text-gray-500 ">See all</p>
      </CardTitle>
      <div>
        <h4 className="flex justify-items-start pb-3 font-medium text-xm">
          Stories About you
        </h4>
        <div className=" flex ">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
            alt="prophile picture"
            className="h-9 w-9 rounded-full mr-2"
          />
          <div className="flex flex-col text-xs">
            <p className="flex font-medium">Mentlemons</p>
            <p className="text-gray-500">2 stories mentioned </p>
          </div>
        </div>
      </div>

      <div>
        <h4 className="flex justify-items-start pb-3 font-medium text-sm">
          New
        </h4>
        <ul className="flex flex-col gap-3">
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 shrink-0 "
            />
            <div className="flex text-xs">
              <p className=" max-w-35 text-left">
                <span className="font-medium">Ulamjadaa </span>
                started folowing you
              </p>
            </div>
            <UserPlus className="bg-purple-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 shrink-0 "
            />
            <div className="flex text-xs">
              <p className=" max-w-35 text-left">
                <span className="font-medium">Ulamjadaa </span>
                started folowing you
              </p>
            </div>
            <UserPlus className="bg-purple-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 shrink-0 "
            />
            <div className="flex text-xs">
              <p className=" max-w-35 text-left">
                <span className="font-medium">Ulamjadaa </span>
                started folowing you
              </p>
            </div>
            <UserPlus className="bg-purple-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 shrink-0 "
            />
            <div className="flex text-xs">
              <p className=" max-w-35 text-left">
                <span className="font-medium">Ulamjadaa </span>
                started folowing you
              </p>
            </div>
            <UserPlus className="bg-purple-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
          <li className="flex items-center justify-between">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 shrink-0 "
            />
            <div className="flex text-xs">
              <p className=" max-w-35 text-left">
                <span className="font-medium">Ulamjadaa </span>
                started folowing you
              </p>
            </div>
            <UserPlus className="bg-purple-100 rounded-full p-1.5 h-8 w-8 shrink-0" />
          </li>
        </ul>
      </div>
    </Card>
  );
}
