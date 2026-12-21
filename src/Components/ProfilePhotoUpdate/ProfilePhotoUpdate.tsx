import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ChangeEvent } from "react";
import { FiCamera } from "react-icons/fi";
import { ThreeCircles } from "react-loader-spinner";
import toast from "react-hot-toast";

type ProfilePhotoUpdateProps = {
  photo: string;
  name: string;
};

export default function ProfilePhotoUpdate({
  photo,
  name,
}: ProfilePhotoUpdateProps) {
  const query = useQueryClient();

  function updateProfilePhoto(file: File) {
    const formData = new FormData();
    formData.append("photo", file);

    return axios.put(
      "https://route-posts.routemisr.com/users/upload-photo",
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { isPending, mutate } = useMutation({
    mutationFn: updateProfilePhoto,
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
      toast.error(message ?? "Failed to update profile photo");
    },
  });

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file) return;

    mutate(file);
    event.currentTarget.value = "";
  }

  return (
    <div className="relative z-10">
      <img
        src={photo}
        alt={`${name}'s profile`}
        className="h-24 w-24 rounded-full border-4 border-white bg-slate-100 object-cover shadow-md dark:border-slate-900 dark:bg-slate-800"
      />
      <label
        aria-label="Change profile photo"
        className={`absolute bottom-0 end-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-cyan-600 text-white shadow transition hover:bg-cyan-700 dark:border-slate-900 dark:bg-cyan-500 dark:hover:bg-cyan-400 ${
          isPending ? "cursor-not-allowed opacity-70" : "cursor-pointer"
        }`}
      >
        <input
          accept="image/*"
          aria-label="Choose a profile photo"
          className="sr-only"
          disabled={isPending}
          onChange={handlePhotoChange}
          type="file"
        />
        {isPending ? (
          <ThreeCircles color="currentColor" height={16} width={16} />
        ) : (
          <FiCamera aria-hidden="true" className="h-4 w-4" />
        )}
      </label>
    </div>
  );
}
