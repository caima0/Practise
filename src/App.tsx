import "./App.css";
import { HeaderSegment } from "./components/segments/header-segment";
import { ActivitySegment } from "./components/segments/activity-segment";

import { StorySegment } from "./components/segments/story-segment";
import { MessagesSegment } from "./components/segments/messages-segment";
import { SuggestedSegment } from "./components/segments/suggested-segment";
import { PostSegment } from "./components/segments/post-segment";
import { ExploreSegment } from "./components/segments/explore-segment";

export default function App() {
  return (
    <div>
      <HeaderSegment />
      <div className="bg-gray-50 rounded-xl rounded-t-none">
        <div className="flex pt-8 pb-8 pl-15 pr-15 gap-8 ">
          <div>
            <ActivitySegment />
            <ExploreSegment />
          </div>

          <div>
            <StorySegment />
            <PostSegment />
          </div>

          <div>
            <MessagesSegment />
            <SuggestedSegment />
          </div>
        </div>
      </div>
    </div>
  );
}
