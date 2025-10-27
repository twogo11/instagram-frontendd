import { Grid3x3, Clapperboard, Bookmark, Tag } from "lucide-react";


export const PostType = () => {
  return (
    <div className="w-[600px] mx-auto fixed flex justify-between items-center border-t border-gray-800 py-3 px-10 bg-black">
      <Grid3x3 className="w-6 h-6 cursor-pointer hover:text-white text-gray-400" />
      <Clapperboard className="w-6 h-6 cursor-pointer hover:text-white text-gray-400" />
      <Bookmark className="w-6 h-6 cursor-pointer hover:text-white text-gray-400" />
      <Tag className="w-6 h-6 cursor-pointer hover:text-white text-gray-400" />
    </div>
  );
};
