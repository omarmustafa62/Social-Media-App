import { useContext, useState } from "react";
import { AiFillLike } from "react-icons/ai";
import { FaRegComment } from "react-icons/fa";
import { IoShareSocialSharp } from "react-icons/io5";
import { BsThreeDots } from "react-icons/bs";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import type { PostType } from "./../Types/Post.type";
import Comment from "../Components/Comment/Comment";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Loader from "../Components/Loader/Loader";
import ErrorFound from "../Pages/ErrorFound/ErrorFound";
import type { CommentType } from "../Types/Comment.Type";
import CommentCreation from "../Components/CommentCreation/CommentCreation";
import { AuthContext } from "../Context/AuthContext";
import { ThreeCircles } from "react-loader-spinner";
import toast from "react-hot-toast";
import UpdatePost from "../Components/UpdatePost/UpdatePost";
import FollowButton from "../Components/FollowButton/FollowButton";

export default function Post({
  post,
  isPostDetails = false,
}: {
  post: PostType;
  isPostDetails?: boolean;
}) {
  const {
    user,
    body,
    image,
    createdAt,
    likesCount,
    commentsCount,
    sharesCount,
    topComment,
    _id,
  } = post;
  const { name, photo, _id: userId } = user;

  const { userId: loginUserId } = useContext(AuthContext);
  const query = useQueryClient();
  const navigate = useNavigate();

  // edit my posts
  const [isEditOpen, setisEditOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [shareBody, setShareBody] = useState("");

  const isLiked =
    post.likes?.some((like) => {
      if (typeof like === "string") return like === loginUserId;
      if (like._id === loginUserId || like.user === loginUserId) return true;
      return (
        typeof like.user === "object" &&
        like.user?._id === loginUserId
      );
    }) ?? false;

  function handleLikePost() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${_id}/like`,
      null,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { isPending: isLikePending, mutate: mutateLike } = useMutation({
    mutationFn: handleLikePost,
    onSuccess: (res) => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
      query.invalidateQueries({ queryKey: ["getSinglePost", _id] });
      toast.success(res.data.message);
    },
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? "Failed to update like");
    },
  });

  function handleSharePost() {
    return axios.post(
      `https://route-posts.routemisr.com/posts/${_id}/share`,
      { body: shareBody.trim() },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { isPending: isSharePending, mutate: mutateShare } = useMutation({
    mutationFn: handleSharePost,
    onSuccess: (res) => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
      query.invalidateQueries({ queryKey: ["getSinglePost", _id] });
      setIsShareOpen(false);
      setShareBody("");
      toast.success(res.data.message);
    },
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? "Failed to share post");
    },
  });

  function handleShareSubmit() {
    mutateShare();
  }

  function getPostComments() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${_id}/comments?page=1&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["getPostComments"],
    queryFn: getPostComments,
    enabled: isPostDetails,
  });

  function handleDeletePost() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${_id}`, {
      headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
    });
  }

  const { isPending, mutate } = useMutation({
    mutationFn: handleDeletePost,

    onSuccess: (res) => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      navigate("/");
      toast.success(res.data.message);
    },
    onError: () => {
      toast.error("Failed to delete post");
    },
    onSettled: () => {},
  });

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return (
      <ErrorFound
        onRetry={() => {
          void refetch();
        }}
      />
    );
  }

  return (
    <>
      <div className="mx-auto my-6 w-full max-w-2xl rounded-2xl bg-white p-5 shadow-lg shadow-slate-200/40 ring-1 ring-slate-200/70 transition-colors dark:bg-slate-900 dark:shadow-slate-950/40 dark:ring-slate-800 sm:p-6">
        {/* start of 3 dots options */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <img
              src={photo}
              className="h-11 w-11 shrink-0 rounded-full border-2 border-blue-500 object-cover"
              alt=""
            />
            <div className="min-w-0">
              <p className="truncate font-bold text-slate-900 dark:text-slate-100">
                {name}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {new Date(createdAt).toLocaleString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
          {loginUserId && loginUserId !== userId && (
            <FollowButton userId={userId} />
          )}
          {loginUserId === userId && (
            <div className="relative shrink-0">
              <button
                aria-expanded={isMenuOpen}
                aria-haspopup="menu"
                aria-label="Post options"
                className="cursor-pointer flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                type="button"
              >
                <BsThreeDots aria-hidden="true" className="h-5 w-5" />
              </button>
              {isMenuOpen && (
                <div
                  className="absolute end-0 top-full z-20 mt-2 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/30"
                  role="menu"
                >
                  <button
                    onClick={() => {setIsMenuOpen(false); setisEditOpen(true)}}
                    className="cursor-pointer flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
                    role="menuitem"
                    type="button"
                  >
                    <FiEdit2
                      aria-hidden="true"
                      className="h-4 w-4 text-slate-500 dark:text-slate-400"
                    />
                    <span>Edit post</span>
                  </button>
                  <button
                    disabled={isPending}
                    onClick={() => {mutate(); setIsMenuOpen(false)}}
                    className={`cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40
                    ${isPending ? "justify-center" : ""}`}
                    role="menuitem"
                    type="button"
                  >
                    {isPending ? (
                      <ThreeCircles
                        color="currentColor"
                        height={16}
                        width={16}
                      />
                    ) : (
                      <>
                        <FiTrash2 aria-hidden="true" className="h-4 w-4" />
                        <span>Delete post</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        {/* end of 3 dots options */}
        <div className="px-1 py-4">
          <p className="mb-4 break-words leading-7 text-slate-800 dark:text-slate-200">
            {body}
          </p>
          {image && (
            <img
              src={image}
              loading="lazy"
              className="max-h-[600px] w-full rounded-xl border border-slate-200 object-cover dark:border-slate-700"
              alt="Post attachment"
            />
          )}
        </div>
        <div className="flex items-center justify-between border-b border-slate-200 px-1 py-3 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white">
              <AiFillLike aria-hidden="true" className="h-4 w-4" />
            </span>
            <span>{likesCount}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              className="transition-colors hover:text-cyan-700 dark:hover:text-cyan-400"
              to={`/postdetails/${_id}`}
            >
              {commentsCount > 0 && `${commentsCount} Comments`}
            </Link>
            <span>{sharesCount > 0 && `${sharesCount} Shares`}</span>
          </div>
        </div>
        <div className="flex items-center border-b border-slate-200 py-1 text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <button
            aria-label={isLiked ? "Unlike post" : "Like post"}
            aria-pressed={isLiked}
            disabled={isLikePending}
            onClick={() => mutateLike()}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:hover:bg-slate-800/70 ${isLiked ? "text-blue-600 dark:text-blue-400" : "hover:text-blue-600 dark:hover:text-blue-400"}`}
            type="button"
          >
            <AiFillLike className="h-5 w-5" />
            <span>{isLiked ? "Unlike" : "Like"}</span>
          </button>
          <Link
            aria-label="Comment on post"
            className="flex flex-1 items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-colors hover:bg-slate-50 hover:text-cyan-700 dark:hover:bg-slate-800/70 dark:hover:text-cyan-400"
            to={`/postdetails/${_id}`}
          >
            <FaRegComment className="h-5 w-5" />
            <span>Comment</span>
          </Link>
          <button
            aria-label="Share post"
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition-colors hover:bg-slate-50 hover:text-cyan-700 dark:hover:bg-slate-800/70 dark:hover:text-cyan-400"
            onClick={() => setIsShareOpen(true)}
            type="button"
          >
            <IoShareSocialSharp className="h-5 w-5" />
            <span>Share</span>
          </button>
        </div>

        {/*Design Comment Creation*/}
        <CommentCreation
          postid={_id}
          queryKey={isPostDetails ? ["getPostComments"] : ["getAllPosts"]}
        />

        {/*Comments*/}
        {topComment && <Comment comment={topComment} />}

        {isPostDetails &&
          data?.data.data.comments &&
          data?.data.data.comments.map((comment: CommentType) => (
            <Comment key={comment._id} comment={comment} />
          ))}

        {isEditOpen && (
          <UpdatePost post={post} onClose={() => setisEditOpen(false)} />
        )}
      </div>
      {isShareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
          <section
            aria-labelledby={`share-post-title-${_id}`}
            aria-modal="true"
            className="my-auto w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-950/30 ring-1 ring-black/5 dark:bg-slate-900 dark:ring-white/10"
            role="dialog"
          >
            <header className="flex items-start justify-between border-b border-slate-100 px-5 py-5 dark:border-slate-800 sm:px-7">
              <div>
                <h2
                  className="text-xl font-bold text-slate-900 dark:text-white"
                  id={`share-post-title-${_id}`}
                >
                  Share post
                </h2>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Add a message before sharing, if you like.
                </p>
              </div>
              <button
                aria-label="Close share dialog"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                disabled={isSharePending}
                onClick={() => setIsShareOpen(false)}
                type="button"
              >
                <span aria-hidden="true" className="text-2xl leading-none">
                  ×
                </span>
              </button>
            </header>

            <div className="space-y-4 px-5 py-6 sm:px-7">
              <textarea
                aria-label="Message to include with the shared post"
                className="min-h-28 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
                onChange={(event) => setShareBody(event.target.value)}
                placeholder="Write an optional message..."
                value={shareBody}
              />
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800/70">
                <p className="mb-1 text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {name}
                </p>
                <p className="line-clamp-3 break-words text-sm text-slate-600 dark:text-slate-300">
                  {body}
                </p>
              </div>
            </div>

            <footer className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/80 px-5 py-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:justify-end sm:px-7">
              <button
                className="cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-200/70 disabled:cursor-not-allowed dark:text-slate-300 dark:hover:bg-slate-800"
                disabled={isSharePending}
                onClick={() => setIsShareOpen(false)}
                type="button"
              >
                Cancel
              </button>
              <button
                className="cursor-pointer rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-600/20 transition hover:bg-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-500/25 disabled:cursor-not-allowed disabled:bg-slate-300 dark:bg-cyan-500 dark:hover:bg-cyan-400 dark:disabled:bg-slate-700"
                disabled={isSharePending}
                onClick={handleShareSubmit}
                type="button"
              >
                {isSharePending ? (
                  <ThreeCircles color="currentColor" height={16} width={16} />
                ) : (
                  "Share"
                )}
              </button>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
