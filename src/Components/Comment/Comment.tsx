import axios from "axios";
import type { CommentType } from "../../Types/Comment.Type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { BsThreeDots } from "react-icons/bs";
import { useContext, useState } from "react";
import { ThreeCircles } from "react-loader-spinner";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { AuthContext } from "../../Context/AuthContext";

export default function Comment({ comment }: { comment: CommentType }) {
  const query = useQueryClient();
  function handleDeleteComment() {
    return axios.delete(
      `https://route-posts.routemisr.com/posts/${comment.post}/comments/${comment._id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }
  function handleUpdateComment() {
    const formData = new FormData();
    formData.append("content", newComment);
    return axios.put(
  `https://route-posts.routemisr.com/posts/${comment.post}/comments/${comment._id}`,
  formData,
  {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("userToken")}`,
    },
  },
);
  }
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { userId: loginUserId } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [newComment, setNewComment] = useState(comment.content);

  const {isPending, mutate } = useMutation({
    mutationFn: handleDeleteComment,

    onSuccess: (res) => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getPostComments"] });
      toast.success(res.data.message);
    },
    onError: () => {
      toast.error("Failed to delete your comment");
    },
    onSettled: () => {},
  });
  // Update the comment
  const { mutate: mutateUpdateComment } = useMutation({
    mutationFn: handleUpdateComment,
    onSuccess: (res) => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getPostComments"] });
      toast.success(res.data.message);
      setIsEditing(false);
    },
    onError: () => {
      toast.error("Failed to update your comment");
    },
    onSettled: () => {},
  });
  return (
    <div className="mt-4 flex items-start gap-3">
      <img
        src={comment?.commentCreator.photo}
        className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover dark:border-slate-700"
        alt=""
      />
      <div className="min-w-0 flex-1 rounded-2xl rounded-tl-md border border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/70">
        <div className="mb-1 flex items-start justify-between gap-2">
          <div className="flex flex-col items-baseline gap-x-2">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              {comment?.commentCreator.name}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {new Date(comment.createdAt).toLocaleString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>
          </div>
          {loginUserId === comment.commentCreator._id && (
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
                    onClick={() => {
                      setIsEditing(true);
                      setIsMenuOpen(false);
                    }}
                    className="cursor-pointer flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-700"
                    role="menuitem"
                    type="button"
                  >
                    <FiEdit2
                      aria-hidden="true"
                      className="h-4 w-4 text-slate-500 dark:text-slate-400"
                    />
                    <span>Edit comment</span>
                  </button>
                  <button
                    disabled={isPending}
                    onClick={() => {
                      mutate();
                      setIsMenuOpen(false);
                    }}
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
                        <span>Delete comment</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
        {isEditing ? (
          <div className="mt-2 w-full space-y-3">
            <textarea
              className="min-h-24 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 leading-relaxed text-slate-800 outline-none transition focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:focus:bg-slate-800"
              value={newComment}
              onChange={(event) => setNewComment(event.target.value)}
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setNewComment(comment.content);
                  setIsEditing(false);
                }}
                className="cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-700"
                type="button"
              >
                Cancel
              </button>
              <button
              onClick={() => mutateUpdateComment()}
                className="cursor-pointer rounded-xl bg-cyan-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-500/20 dark:bg-cyan-500 dark:hover:bg-cyan-400"
                type="button"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <p>{comment?.content}</p>
        )}
        {comment.image && (
          <img
            src={comment.image}
            alt="Comment attachment"
            className="mt-3 max-h-80 w-full max-w-sm rounded-xl border border-slate-200 object-cover dark:border-slate-700"
          />
        )}
      </div>
    </div>
  );
}
