import { FaRegImage } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { useRef, useState, type ChangeEvent } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ThreeCircles } from "react-loader-spinner";
import toast from "react-hot-toast";
import CurrentUserAvatar from "../CurrentUserAvatar/CurrentUserAvatar";

export default function PostCreation() {
  const [isUploaded, setisUploaded] = useState("");
  const query = useQueryClient();

  const formData = new FormData();
  const textInput = useRef<HTMLTextAreaElement>(null);
  const imageInput = useRef<HTMLInputElement>(null);

  function createPost() {
    return axios.post(
      "https://route-posts.routemisr.com/posts",
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { isPending, mutate } = useMutation({
    mutationFn: createPost,
    onSuccess: (res) => {
      toast.success(res.data.message);
      if (textInput.current) textInput.current.value = "";
      if (imageInput.current) imageInput.current.value = "";
      formData.delete("body");
      formData.delete("image");
      setisUploaded("");
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
    },
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? "Failed to create post");
    },
  });

  function handleCreatePost() {
    if (!textInput.current || !imageInput.current) return;
    if (textInput.current.value === "" && imageInput.current.value === "") {
      return;
    }

    if (textInput.current.value) {
      formData.append("body", textInput.current.value);
    }
    if (imageInput.current.value) {
      const image = imageInput.current.files?.[0];
      if (image) formData.append("image", image);
    }
    mutate();
  }

  function handleImagePreview(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    setisUploaded(URL.createObjectURL(file));
  }

  function handleRemoveImage() {
    if (imageInput.current) imageInput.current.value = "";
    setisUploaded("");
  }

  return (
    <div
      aria-label="Create a post"
      className="mx-auto mb-6 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-4 shadow-lg shadow-slate-200/30 dark:border-slate-800 dark:bg-slate-900 dark:shadow-slate-950/30 sm:p-5"
    >
      <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-slate-100">
        Create post
      </h2>

      <div className="flex items-start gap-3">
        <CurrentUserAvatar className="h-11 w-11" />
        <textarea
          ref={textInput}
          aria-label="Post text"
          className="min-h-20 w-full resize-y rounded-2xl bg-slate-50 px-4 py-3 text-base text-slate-800 outline-none transition placeholder:text-slate-400 focus:ring-2 focus:ring-cyan-500/30 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
          placeholder="What's on your mind?"
          rows={2}
        />
      </div>

      {isUploaded && (
        <div className="relative mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800">
          <img
            src={isUploaded}
            alt="Selected post image"
            className="max-h-96 w-full object-contain"
          />
          <button
            aria-label="Remove selected image"
            className="absolute right-3 top-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-700 shadow transition hover:bg-white dark:bg-slate-900/90 dark:text-slate-200 dark:hover:bg-slate-900"
            onClick={handleRemoveImage}
            type="button"
          >
            <IoClose aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
        <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          Add to your post
        </span>
        <div className="flex items-center gap-2">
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
          <button
            disabled={isPending}
            onClick={() => handleCreatePost()}
            className="cursor-pointer rounded-xl bg-cyan-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-cyan-700 focus:outline-none focus:ring-4 focus:ring-cyan-500/25 dark:bg-cyan-500 dark:hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700"
            type="button"
          >
            {isPending ? (
              <ThreeCircles color="#0e7490" height={16} width={16} />
            ) : (
              "Post"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
