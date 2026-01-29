import { Search, Settings2, SquarePen } from "lucide-react";
import { Card, CardTitle } from "../ui/card";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";

export function MessagesSegment() {
  return (
    <Card className="p-6 max-w-75">
      <CardTitle className="flex justify-between items-center">
        <h3>Messages</h3>
        <SquarePen />
      </CardTitle>
      <InputGroup className="max-w-150">
        <InputGroupInput placeholder="Search comments" />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <Settings2 />
        </InputGroupAddon>
      </InputGroup>
      <div className="flex justify-between items-center text-sm border-b border-gray-300">
        <div className="flex gap-3 items-center">
          <p className="font-medium border-b-2 border-black pb-2 -mb-px">
            Primary
          </p>
          <p className="text-gray-500 pb-2">General</p>
        </div>
        <p className="text-purple-500 pb-2 text-xs">Requests (2)</p>
      </div>
      <div>
        <ul className=" flex flex-col gap-3">
          <li className="flex items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 "
            />
            <div className="flex text-xs flex-col text-start">
              <p className=" max-w-35   font-medium">Ulamjadaa</p>
              <p className="text-gray-500">active 30 minutes ago</p>
            </div>
          </li>
          <li className="flex items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 "
            />
            <div className="flex text-xs flex-col text-start">
              <p className=" max-w-35   font-medium">Ulamjadaa</p>
              <p className="text-gray-500">active 30 minutes ago</p>
            </div>
          </li>
          <li className="flex items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 "
            />
            <div className="flex text-xs flex-col text-start">
              <p className=" max-w-35   font-medium">Ulamjadaa</p>
              <p className="text-gray-500">active 30 minutes ago</p>
            </div>
          </li>
          <li className="flex items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 "
            />
            <div className="flex text-xs flex-col text-start">
              <p className=" max-w-35   font-medium">Ulamjadaa</p>
              <p className="text-gray-500">active 30 minutes ago</p>
            </div>
          </li>
          <li className="flex items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 "
            />
            <div className="flex text-xs flex-col text-start">
              <p className=" max-w-35   font-medium">Ulamjadaa</p>
              <p className="text-gray-500">active 30 minutes ago</p>
            </div>
          </li>
          <li className="flex items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 "
            />
            <div className="flex text-xs flex-col text-start">
              <p className=" max-w-35   font-medium">Ulamjadaa</p>
              <p className="text-gray-500">active 30 minutes ago</p>
            </div>
          </li>
          <li className="flex items-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
              alt="prophile picture"
              className="h-9 w-9 rounded-full mr-2 "
            />
            <div className="flex text-xs flex-col text-start">
              <p className=" max-w-35   font-medium">Ulamjadaa</p>
              <p className="text-gray-500">active 30 minutes ago</p>
            </div>
          </li>
        </ul>
      </div>
    </Card>
  );
}
