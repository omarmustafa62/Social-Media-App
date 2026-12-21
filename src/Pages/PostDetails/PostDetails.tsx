import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import Loader from '../../Components/Loader/Loader'
import ErrorFound from '../ErrorFound/ErrorFound'
import { useParams } from 'react-router-dom'
import Post from '../../Post/Post'
import { Helmet } from 'react-helmet'

export default function PostDetails() {
    const {id} = useParams()

    // get post id

function getPostDetails () {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
        headers : {
            Authorization : `Bearer ${localStorage.getItem(`userToken`)}`
        }
    })
}

const {data, isLoading, isError, refetch } = useQuery({
  queryKey : ["getSinglePost", id],
  queryFn : getPostDetails,
})

if(isLoading){
  return (
    <>
      <Helmet>
        <title>Post details | Flux</title>
        <meta name="description" content="View this post and join the conversation on Flux." />
      </Helmet>
      <Loader />
    </>
  )
}

if (isError) {
  return (
    <>
      <Helmet>
        <title>Post details | Flux</title>
        <meta name="description" content="View this post and join the conversation on Flux." />
      </Helmet>
      <ErrorFound onRetry={() => { void refetch() }} />
    </>
  )
}


  return (
    <>
    <Helmet>
      <title>Post details | Flux</title>
      <meta name="description" content="View this post and join the conversation on Flux." />
    </Helmet>
    <Post post={data?.data.data.post} isPostDetails={true} />
    </>
  )
}
