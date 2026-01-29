import { Video, Search, SquarePlus } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";

export function HeaderSegment() {
  return (
    <Card className="pr-20 pl-20 pb-5 pt-5 rounded-b-none ">
      <CardTitle className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Piqosocial</h1>
        <InputGroup className="max-w-150">
          <InputGroupInput placeholder="Search for creators, inspirations, projects..." />
          <InputGroupAddon>
            <Search />
          </InputGroupAddon>
        </InputGroup>
        <div className="flex items-center gap-3 ">
          <SquarePlus className="bg-gray-100 rounded-full p-1.5 h-9 w-9" />
          <Video className="bg-gray-100 rounded-full p-1.5 h-9 w-9" />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
            alt="prophile picture"
            className="h-9 w-9 rounded-full"
          />
        </div>
      </CardTitle>
    </Card>
  );
}
