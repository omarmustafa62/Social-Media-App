import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet";
import type { UserType } from "../../Types/ProfileUser.type";
import { FiCalendar, FiMail, FiUser, FiUsers } from "react-icons/fi";
import Loader from "../../Components/Loader/Loader";
import ErrorFound from "../ErrorFound/ErrorFound";
import Post from "../../Post/Post";
import type { PostType } from "../../Types/Post.type";
import PostCreation from "../../Components/PostCreation/PostCreation";
import ChangePassword from "../../Components/ChangePassword/ChangePassword";
import ProfilePhotoUpdate from "../../Components/ProfilePhotoUpdate/ProfilePhotoUpdate";

export default function Profile() {
  function getMyProfile() {
    return axios.get(`https://route-posts.routemisr.com/users/profile-data`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["getMyProfile"],
    queryFn: getMyProfile,
  });
  function getMyPosts(){
  return axios.get(`https://route-posts.routemisr.com/users/${user._id}/posts`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    })
}
const user: UserType = data?.data.data.user;

const {
  data: postUserData,
  isLoading: loadingUser,
  isError: isPostsError,
  refetch: refetchMyPosts,
} = useQuery({
  queryKey : ["getUserPosts"],
  queryFn: getMyPosts,
  enabled : !isLoading && !isError && !!data
})

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return <ErrorFound onRetry={() => void refetch()} />;
  }

  return (
    <>
      <Helmet>
        <title>Profile | Flux</title>
        <meta name="description" content="View your Flux profile." />
      </Helmet>
      {user ? (
        <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">


          <section className="overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-lg shadow-slate-200/30 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/30">
            <div className="relative h-32 bg-gradient-to-r from-cyan-500 to-blue-600 sm:h-40">
              {user?.cover && (
                <img
                  src={user?.cover}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 to-transparent" />
            </div>

            <div className="px-5 pb-6 sm:px-8">
              <div className="-mt-12 flex flex-col items-center text-center">
                <ProfilePhotoUpdate
                  photo={user.photo}
                  name={user.name}
                />
                <h2 className="mt-3 text-xl font-bold text-slate-900 dark:text-slate-100">
                  {user?.name}
                </h2>
                <p className="mt-1 text-sm text-cyan-700 dark:text-cyan-400">
                  @{user?.username}
                </p>
                <div className="mt-5 grid w-full max-w-sm grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/60">
                    <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                      {(
                        user.followersCount ??
                        user.followers?.length ??
                        0
                      ).toLocaleString()}
                    </p>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Followers
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-200/70 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/60">
                    <p className="text-xl font-bold text-slate-900 dark:text-slate-100">
                      {(
                        user.followingCount ??
                        user.following?.length ??
                        0
                      ).toLocaleString()}
                    </p>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Following
                    </p>
                  </div>
                </div>
              </div>

              <dl className="mt-7 grid gap-3 sm:grid-cols-2">
                <div className="flex min-w-0 items-start gap-2 rounded-2xl border border-slate-200/70 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60 sm:gap-3 sm:p-4">
                  <FiMail className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Email
                    </dt>
                    <dd className="mt-1 break-words text-xs font-medium text-slate-800 dark:text-slate-200 sm:text-sm">
                      {user?.email}
                    </dd>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                  <FiCalendar className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                  <div>
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Date of birth
                    </dt>
                    <dd className="mt-1 text-sm font-medium text-slate-800 dark:text-slate-200">
                      {new Date(user?.dateOfBirth).toLocaleDateString()}
                    </dd>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                  <FiUser className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                  <div className="min-w-0">
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Username
                    </dt>
                    <dd className="mt-1 break-all text-sm font-medium text-slate-800 dark:text-slate-200">
                      {user?.username}
                    </dd>
                  </div>
                </div>

                <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-slate-200/70 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                  <FiUsers className="mt-0.5 h-5 w-5 shrink-0 text-cyan-600 dark:text-cyan-400" />
                  <div>
                    <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Gender
                    </dt>
                    <dd className="mt-1 text-sm font-medium capitalize text-slate-800 dark:text-slate-200">
                      {user?.gender}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </section>
          <ChangePassword />
        </main>
      ) : (
        <p className="py-12 text-center text-slate-600 dark:text-slate-400">
          Profile information is unavailable.
        </p>
      )}
      <PostCreation />
      {loadingUser ? (
        <Loader />
      ) : isPostsError ? (
        <ErrorFound onRetry={() => void refetchMyPosts()} />
      ) : (
        postUserData?.data.data.posts.map((currentPost: PostType) => (
          <Post key={currentPost._id} post={currentPost} />
        ))
      )}
    </>
  );
}
