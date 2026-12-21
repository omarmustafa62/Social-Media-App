import type { CommentType } from "./Comment.Type";

type PostLike =
  | string
  | {
      _id?: string;
      user?: string | { _id?: string };
    };

export interface PostType {
  _id: string;
  body: string;
  privacy: string;
  user: User;
  image: string;
  sharedPost: PostType | null;
  likes: PostLike[];
  createdAt: string;
  commentsCount: number;
  topComment?: CommentType | null;
  sharesCount: number;
  likesCount: number;
  isShare: boolean;
  id: string;
  bookmarked: boolean;
}

export interface User {
  _id: string;
  name: string;
  username: string;
  photo: string;
}