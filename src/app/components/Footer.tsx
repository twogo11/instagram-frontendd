import { SquarePlus, House, Send, UserRound, Heart } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  return (
    <div className="w-[600px] mx-auto fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 z-50">
      <div className="w-full flex justify-between p-4">
        <div className="flex justify-between w-full px-2">
          <Link href="/">
            <House size={27} className="hover:opacity-60 cursor-pointer" />
          </Link>

          <Heart size={27} className="hover:opacity-60 cursor-pointer" />

          <Link href="/create">
            <SquarePlus size={27} className="hover:opacity-60 cursor-pointer" />
          </Link>

          <Send size={27} className="hover:opacity-60 cursor-pointer" />

          <UserRound size={27} className="hover:opacity-60 cursor-pointer" />
        </div>
      </div>
    </div>
  );
};
