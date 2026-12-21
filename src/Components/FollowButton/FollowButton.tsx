import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FiUserCheck, FiUserPlus } from "react-icons/fi";
import { ThreeCircles } from "react-loader-spinner";
import toast from "react-hot-toast";

export default function FollowButton({ userId }: { userId: string }) {
  const query = useQueryClient();

  function getMyProfile() {
    return axios.get("https://route-posts.routemisr.com/users/profile-data", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  const { data: profileData } = useQuery({
    queryKey: ["getMyProfile"],
    queryFn: getMyProfile,
    staleTime: 5 * 60 * 1000,
  });

  const following: string[] =
    profileData?.data?.data?.user?.following ?? [];
  const isCurrentUser = profileData?.data?.data?.user?._id === userId;
  const isFollowing = following.includes(userId);

  function toggleFollow() {
    return axios.put(
      `https://route-posts.routemisr.com/users/${userId}/follow`,
      null,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { isPending, mutate } = useMutation({
    mutationFn: toggleFollow,
    onSuccess: (res) => {
      query.invalidateQueries({ queryKey: ["getMyProfile"] });
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
      toast.success(res.data.message);
    },
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? "Failed to update follow status");
    },
  });

  return (
    <button
      aria-label={isFollowing ? "Unfollow user" : "Follow user"}
      aria-pressed={isFollowing}
      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500/40 disabled:cursor-not-allowed disabled:opacity-60 ${
        isFollowing
          ? "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          : "bg-cyan-50 text-cyan-700 hover:bg-cyan-100 dark:bg-cyan-950/60 dark:text-cyan-300 dark:hover:bg-cyan-900/60"
      }`}
      disabled={!profileData || isPending || isCurrentUser}
      onClick={() => mutate()}
      type="button"
    >
      {isPending ? (
        <ThreeCircles color="currentColor" height={14} width={14} />
      ) : isFollowing ? (
        <FiUserCheck aria-hidden="true" className="h-4 w-4" />
      ) : (
        <FiUserPlus aria-hidden="true" className="h-4 w-4" />
      )}
      <span>{isFollowing ? "Following" : "Follow"}</span>
    </button>
  );
}
