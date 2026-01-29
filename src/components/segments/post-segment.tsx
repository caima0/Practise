import { Bookmark, Ellipsis, Heart, MessageCircle, Share2 } from "lucide-react";
import { Card } from "../ui/card";
import { AvatarGroup } from "../ui/avatar";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";

export function PostSegment() {
  return (
    <Card className="mt-4 max-w-160">
      <div className="flex items-center ml-6 mr-6 justify-between">
        <div className="flex">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Cat_November_2010-1a.jpg/960px-Cat_November_2010-1a.jpg"
            alt="prophile picture"
            className="h-9 w-9 rounded-full mr-2 shrink-0 "
          />
          <div className="flex flex-col text-xs text-left justify-center gap-0.5">
            <p>Ulamjadaa</p>
            <p className="text-gray-500">Suggested for you</p>
          </div>
        </div>
        <Ellipsis />
      </div>
      <div className="flex justify-center ">
        <img
          src="https://cdn.britannica.com/34/235834-050-C5843610/two-different-breeds-of-cats-side-by-side-outdoors-in-the-garden.jpg"
          alt="Post"
          className="rounded-sm max-w-125"
        />
      </div>
      <div className="flex justify-between ml-6 mr-6">
        <div className="flex gap-4">
          <Heart className="stroke-purple-600 fill-purple-600" />
          <MessageCircle />
          <Share2 />
        </div>
        <Bookmark />
      </div>
      <div className="flex ml-6 mr-6 gap-2 items-center">
        <AvatarGroup className="flex -space-x-3.5 ">
          <Avatar>
            <AvatarImage
              src="https://upload.wikimedia.org/wikipedia/commons/9/9a/Cat_07464_kalamis_safinaz.jpg"
              alt="cat"
              className="h-8 w-8 rounded-full border-white border-2"
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8">
            <AvatarImage
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Tabby_cat_with_visible_nictitating_membrane.jpg/250px-Tabby_cat_with_visible_nictitating_membrane.jpg"
              alt="cat2"
              className="h-8 w-8 rounded-full border-white border-2"
            />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
          <Avatar className="h-8 w-8">
            <AvatarImage
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Cat03.jpg/1200px-Cat03.jpg"
              alt="cat3"
              className="h-8 w-8 rounded-full border-white border-2"
            />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
        </AvatarGroup>
        <p className="text-sm">
          Liked by <span className="font-medium">Плямка</span> and
          <span className="font-medium"> 1,993 others</span>
        </p>
      </div>
      <p className="text-sm text-left  ml-6 mr-6">
        <span className="font-medium">afshint2y </span>We know the voices in our
        heads aren't real, but sometimes their ideas are just too good to
        ignore.
      </p>
    </Card>
  );
}
