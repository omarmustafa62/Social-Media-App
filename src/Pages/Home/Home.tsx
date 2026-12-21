import axios from "axios"
import type { PostType } from "../../Types/Post.type";
import Post from "../../Post/Post";
import Loader from "../../Components/Loader/Loader";
import ErrorFound from "../../Pages/ErrorFound/ErrorFound";
import { useQuery } from "@tanstack/react-query";
import PostCreation from "../../Components/PostCreation/PostCreation";
import { Helmet } from "react-helmet";


export default function Home() {
  function getAllPosts() {
    return axios.get(`https://route-posts.routemisr.com/posts?sort=-createdAt`, {
      headers : {
        Authorization : `Bearer ${localStorage.getItem("userToken")}`
      }
    })
  }

  
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey : ["getAllPosts"],
    queryFn : getAllPosts,
  });

if(isLoading){
  return (
    <>
      <Helmet>
        <title>Home | Flux</title>
        <meta name="description" content="See the latest posts from your Flux community." />
      </Helmet>
      <Loader />
    </>
  )
}

  if (isError) {
  return (
    <>
      <Helmet>
        <title>Home | Flux</title>
        <meta name="description" content="See the latest posts from your Flux community." />
      </Helmet>
      <ErrorFound onRetry={() => void refetch()} />
    </>
  )
}

  return (
    <>
    <Helmet>
      <title>Home | Flux</title>
      <meta name="description" content="See the latest posts from your Flux community." />
    </Helmet>
    <div className="my-8">
      <PostCreation />
      {data?.data.data.posts.map((post : PostType) => (
        <Post post={post}  key={post.id} isPostDetails={false} />
    ))}
    </div>
        </>
  )
  
}
