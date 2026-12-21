import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { FaRegImage } from "react-icons/fa";
import { IoSend } from "react-icons/io5";
import { ThreeCircles } from "react-loader-spinner";
import CurrentUserAvatar from "../CurrentUserAvatar/CurrentUserAvatar";

export default function CommentCreation({
  postid,
  queryKey,
}: {
  postid: string;
  queryKey: string[];
}) {
  const form = useForm({
    defaultValues: {
      content: "",
      image: "",
    },
  });

  const queryRefetch = useQueryClient();
  const { register, handleSubmit, reset } = form;
  const formData = new FormData();

  function createComment() {
    return axios.post(
      `https://route-posts.routemisr.com/posts/${postid}/comments`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { isPending, mutate } = useMutation({
    mutationFn: createComment,
    onSuccess: (res) => {
      toast.success(res.data.message);
      reset();
      formData.delete("content");
      formData.delete("image");
      queryRefetch.invalidateQueries({ queryKey });
    },
    onError: (error) => {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message
        : undefined;
      toast.error(message ?? "Failed to add comment");
    },
  });

  function handleCreateComment(values: { content: string; image: string }) {
    if (!values.content && !values.image) return;

    if (values.content) {
      formData.append("content", values.content);
    }
    if (values.image) {
      formData.append("image", values.image[0]);
    }
    mutate();
  }

  return (
    <div className="border-b border-slate-200 py-4 dark:border-slate-800">
      <form className="mx-auto" onSubmit={handleSubmit(handleCreateComment)}>
        <div className="flex items-center gap-3">
          <CurrentUserAvatar className="h-10 w-10" />

          <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 transition focus-within:border-cyan-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800/70 dark:focus-within:bg-slate-800">
            <input
              {...register("content")}
              aria-label="Write a comment"
              name="content"
              className="block min-h-8 w-full bg-transparent py-1 text-sm leading-6 text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-400"
              placeholder="Write a comment..."
            />
            <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 pt-2 dark:border-slate-700">
              <label className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-cyan-50 hover:text-cyan-700 focus-within:ring-2 focus-within:ring-cyan-500/30 dark:text-slate-400 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-400">
                <input
                  {...register("image")}
                  accept="image/*"
                  aria-label="Add an image to your comment"
                  className="sr-only"
                  name="image"
                  type="file"
                />
                <FaRegImage aria-hidden="true" className="h-4 w-4" />
              </label>
              <button
                disabled={isPending}
                aria-label="Post comment"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-500 transition hover:bg-cyan-50 hover:text-cyan-700 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 disabled:cursor-not-allowed disabled:bg-slate-300 dark:text-slate-300 dark:hover:bg-cyan-950/40 dark:hover:text-cyan-400 dark:disabled:bg-slate-700"
                type="submit"
              >
                {isPending ? (
                  <ThreeCircles color="#0e7490" height={16} width={16} />
                ) : (
                  <IoSend aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
