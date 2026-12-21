import { FiX } from "react-icons/fi";
import { FaRegImage } from "react-icons/fa";
import type { PostType } from "./../../Types/Post.type";
import { useEffect, useRef, useState, type ChangeEvent } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { ThreeCircles } from "react-loader-spinner";
import { IoClose } from "react-icons/io5";
import CurrentUserAvatar from "../CurrentUserAvatar/CurrentUserAvatar";

export default function UpdatePost({
  post,
  onClose,
}: {
  post: PostType;
  onClose: () => void;
}) {
  const [isUploaded, setisUploaded] = useState("");
  const [newPostBody, setNewPostBody] = useState(post.body);
  const [newPostImage, setNewPostImage] = useState<File | null>(null);
  const query = useQueryClient();
  const imageInput = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isUploaded) return;
    return () => URL.revokeObjectURL(isUploaded);
  }, [isUploaded]);

  function handleImagePreview(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    setNewPostImage(file);
    setisUploaded(URL.createObjectURL(file));
  }

  function updatePostDetails() {
    const formData = new FormData();
    formData.append("body", newPostBody);
    if (newPostImage) {
      formData.append("image", newPostImage);
    }

    return axios.put(
      `https://route-posts.routemisr.com/posts/${post._id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem(`userToken`)}`,
        },
      },
    );
  }

  const { isPending, mutate } = useMutation({
    mutationKey: ["updateSinglePost"],
    mutationFn: updatePostDetails,
    onSuccess: (res) => {
      onClose();
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getSinglePost", post._id] });
      toast.success(res.data.message);
    },
    onError: () => {
      toast.error("Failed to update post");
    },
    onSettled: () => {},
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
      <section
        aria-labelledby="edit-post-title"
        aria-modal="true"
        className="my-auto w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-950/30 ring-1 ring-black/5 dark:bg-slate-900 dark:ring-white/10"
        role="dialog"
      >
        <header className="flex items-start justify-between border-b border-slate-100 px-5 py-5 dark:border-slate-800 sm:px-7">
          <div>
            <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-400">
              Your post
            </p>
            <h2
              className="text-xl font-bold text-slate-900 dark:text-white"
              id="edit-post-title"
            >
              Edit post
            </h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Make changes to your post below.
            </p>
          </div>
          <button
            aria-label="Close edit post dialog"
            className="cursor-pointer flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/40 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            onClick={onClose}
            type="button"
          >
            <FiX aria-hidden="true" className="h-5 w-5" />
          </button>
        </header>

        <div>
          <div className="max-h-[65vh] space-y-5 overflow-y-auto px-5 py-6 sm:px-7">
            <div className="flex items-center gap-3">
              <CurrentUserAvatar className="h-11 w-11" />
              <div>
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  {post.user.name}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Editing your post
                </p>
              </div>
            </div>

            {post.body && (
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Post text
                </span>
                <textarea
                  className="min-h-36 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 leading-7 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
                  value={newPostBody}
                  onChange={(e) => setNewPostBody(e.target.value)}
                />
              </label>
            )}

            {(isUploaded || post.image) && (
              <div className="overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60">
                <div className="relative flex min-h-32 flex-col items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  {isUploaded && <img src={isUploaded} alt={post.body} />}
                  {post.image && !isUploaded && (
                    <img src={post.image} alt={post.body} />
                  )}
                  {isUploaded && (
                    <button
                      aria-label="Remove selected image"
                      className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 shadow transition hover:bg-white dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-900"
                      type="button"
                      onClick={() => {
                        if (imageInput.current) imageInput.current.value = "";
                        setNewPostImage(null);
                        setisUploaded("");
                      }}
                    >
                      <IoClose aria-hidden="true" className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>
            )}
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 focus-within:ring-2 focus-within:ring-emerald-500/30 dark:text-emerald-400 dark:hover:bg-emerald-950/40">
              <input
                accept="image/*"
                aria-label="Choose a photo"
                className="sr-only"
                name="image"
                type="file"
                ref={imageInput}
                onChange={handleImagePreview}
              />
              <FaRegImage aria-hidden="true" className="h-5 w-5" />
              <span>Photo/video</span>
            </label>
          </div>

          <footer className="flex flex-col-reverse gap-3 border-t border-slate-100 bg-slate-50/80 px-5 py-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:justify-end sm:px-7">
            <button
              className="cursor-pointer rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-800"
              onClick={onClose}
              type="button"
            >
              Cancel
            </button>
            <button
              disabled={isPending}
              onClick={() => mutate()}
              className={`cursor-pointer disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700 rounded-xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-600/20 transition hover:bg-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-500/25 dark:bg-cyan-500 dark:hover:bg-cyan-400
              ${isPending ? "justify-center" : ""}`}
              type="button"
            >
              {isPending ? (
                <ThreeCircles color="currentColor" height={16} width={16} />
              ) : (
                "Save changes"
              )}
            </button>
          </footer>
        </div>
      </section>
    </div>
  );
}
