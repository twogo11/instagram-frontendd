"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAxios } from "../hooks/useAxios";
import { UserRound, Verified, Settings } from "lucide-react";
import { User } from "../types";
import { PostType } from "../components/PostType";

const Page = () => {
  const { username } = useParams();
  const [user, setUser] = useState<User | null>(null);
  const [isNotFound, setIsNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const axios = useAxios();

  useEffect(() => {
    axios
      .get(`/users/${username}`)
      .then((res) => {
        setUser(res.data);
      })
      .catch((res) => {
        if (res.status === 404) {
          setIsNotFound(true);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <>Loading...</>;
  if (isNotFound) return <>User with username {username} not found!</>;

  return (
    <div className="min-h-screen bg-black text-white font-sans w-[600px] mx-auto py-8">
      {/* Profile Header */}
      <div className="w-full p-4 flex items-start gap-10 border-b border-gray-800">
        {/* Profile image */}
        <div>
          <img
            src="https://www.politico.com/dims4/default/resize/1260/quality/90/format/webp?url=https%3A%2F%2Fstatic.politico.com%2F84%2Ff1%2F28d495534693990f6f40f8309cc0%2Fkanye-running.png" // энд өөрийн зурагны URL-ийг оруулна
            alt="Profile"
            className="w-[120px] h-[120px] rounded-full object-cover"
          />
        </div>

        {/* Profile info */}
        <div className="flex-1">
          {/* Username + buttons */}
          <div className="flex items-center justify-between">
            {/* Username + Verified */}
            <div className="flex items-center gap-1  font-semibold text-3xl">
              {user?.username}
              <Verified className="w-5 h-5 text-blue-500" />
            </div>

            {/* Buttons + Settings grouped */}
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 rounded-md bg-[#202327] text-sb font-medium hover:bg-[#2c2f33] transition">
                Edit profile
              </button>
              <button className="px-4 py-2 rounded-md bg-[#202327] text-sb font-medium hover:bg-[#2c2f33] transition">
                View archive
              </button>
              <div className="flex items-center justify-center p-2 rounded-md bg-[#202327] hover:bg-[#2c2f33] cursor-pointer transition">
                <Settings className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-10 text-gray-400 mt-5 text-l">
            <span>
              <span className="text-white font-semibold">320</span> posts
            </span>
            <span>
              <span className="text-white font-semibold">1.9M</span> followers
            </span>
            <span>
              <span className="text-white font-semibold">69</span> following
            </span>
          </div>

          {/* Bio */}
          <div className="mt-2">
           <p className="text-white text-sb">I don’t follow trends. I design them.</p>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div>
        <PostType />
      </div>
    </div>
  );
};

export default Page;
