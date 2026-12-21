import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { FaRegUser } from "react-icons/fa";

export default function CurrentUserAvatar({
  className,
}: {
  className: string;
}) {
  function getMyProfile() {
    return axios.get("https://route-posts.routemisr.com/users/profile-data", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  const { data } = useQuery({
    queryKey: ["getMyProfile"],
    queryFn: getMyProfile,
    staleTime: 5 * 60 * 1000,
  });

  const photo = data?.data?.data?.user?.photo;

  if (!photo) {
    return (
      <div
        aria-label="Your profile photo"
        className={`flex shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 ${className}`}
        role="img"
      >
        <FaRegUser aria-hidden="true" className="h-5 w-5" />
      </div>
    );
  }

  return (
    <img
      alt="Your profile"
      className={`shrink-0 rounded-full border border-slate-200 object-cover dark:border-slate-700 ${className}`}
      src={photo}
    />
  );
}
