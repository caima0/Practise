import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import { Card, CardTitle } from "../ui/card";

export function ExploreSegment() {
  return (
    <Card className="mt-5 p-6">
      <CardTitle className="flex justify-between items-center">
        <h3>Explore</h3>
        <p className="text-gray-500 text-sm ">See all</p>
      </CardTitle>
      <ScrollArea className=" ">
        <ul className="flex items-center gap-3 mb-2 pb-2 max-w-0">
          <li className="bg-gray-200 rounded-2xl p-1 pl-2 pr-2 ">
            <p className="text-sm">Product</p>
          </li>
          <li className="bg-gray-200 rounded-2xl p-1 pl-2 pr-2">
            <p className="text-sm">Website</p>
          </li>
          <li className="bg-gray-200 rounded-2xl p-1 pl-2 pr-2">
            <p className="text-sm">Ilustration</p>
          </li>
          <li className="bg-gray-200 rounded-2xl p-1 pl-2 pr-2">
            <p className="text-sm">Product</p>
          </li>
        </ul>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
      <div className="grid grid-cols-3 grid-rows-4 gap-2 items-center max-w-55">
        <div>
          <img
            src="https://media.4-paws.org/d/2/5/f/d25ff020556e4b5eae747c55576f3b50886c0b90/cut%20cat%20serhio%2002-1813x1811-720x719.jpg"
            alt="small cat"
            className="rounded-sm"
          />
        </div>
        <div className="col-start-1 row-start-2">
          <img
            src="https://media.4-paws.org/d/2/5/f/d25ff020556e4b5eae747c55576f3b50886c0b90/cut%20cat%20serhio%2002-1813x1811-720x719.jpg"
            alt="small cat"
            className="rounded-sm"
          />
        </div>
        <div className="col-start-2 row-start-1">
          <img
            src="https://media.4-paws.org/d/2/5/f/d25ff020556e4b5eae747c55576f3b50886c0b90/cut%20cat%20serhio%2002-1813x1811-720x719.jpg"
            alt="small cat"
            className="rounded-sm"
          />
        </div>
        <div className="col-start-2 row-start-2">
          <img
            src="https://media.4-paws.org/d/2/5/f/d25ff020556e4b5eae747c55576f3b50886c0b90/cut%20cat%20serhio%2002-1813x1811-720x719.jpg"
            alt="small cat"
            className="rounded-sm"
          />
        </div>

        <div className="col-start-3 row-start-1 row-span-2">
          <img
            src="https://media.istockphoto.com/id/1443562748/pl/zdj%C4%99cie/s%C5%82odki-kot-imbirowy.jpg?s=612x612&w=0&k=20&c=PBROZyqdw6WwkX_8bn4NbeVA8XLDhdzM_GrNgJg1xQ8="
            alt="long cat"
            className="rounded-sm"
          />
        </div>

        <div className="row-start-3 row-span-2">
          <img
            src="https://media.istockphoto.com/id/1443562748/pl/zdj%C4%99cie/s%C5%82odki-kot-imbirowy.jpg?s=612x612&w=0&k=20&c=PBROZyqdw6WwkX_8bn4NbeVA8XLDhdzM_GrNgJg1xQ8="
            alt="long cat"
            className="rounded-sm"
          />
        </div>
        <div className="row-start-3">
          <img
            src="https://media.4-paws.org/d/2/5/f/d25ff020556e4b5eae747c55576f3b50886c0b90/cut%20cat%20serhio%2002-1813x1811-720x719.jpg"
            alt="small cat"
            className="rounded-sm"
          />
        </div>
        <div className="col-start-2 row-start-4">
          <img
            src="https://media.4-paws.org/d/2/5/f/d25ff020556e4b5eae747c55576f3b50886c0b90/cut%20cat%20serhio%2002-1813x1811-720x719.jpg"
            alt="small cat"
            className="rounded-sm"
          />
        </div>
        <div className="col-start-3 row-start-3">
          <img
            src="https://media.4-paws.org/d/2/5/f/d25ff020556e4b5eae747c55576f3b50886c0b90/cut%20cat%20serhio%2002-1813x1811-720x719.jpg"
            alt="small cat"
            className="rounded-sm"
          />
        </div>
        <div className="col-start-3 row-start-4">
          <img
            src="https://media.4-paws.org/d/2/5/f/d25ff020556e4b5eae747c55576f3b50886c0b90/cut%20cat%20serhio%2002-1813x1811-720x719.jpg"
            alt="small cat"
            className="rounded-sm"
          />
        </div>
      </div>
    </Card>
  );
}
