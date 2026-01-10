import { useParams, useNavigate } from "react-router-dom";
import { AUTHORS } from "../../utils/constants";
// lucide-react icons import
import { ArrowLeft, Calendar, User } from "lucide-react";

const PostDetail = ({ posts }) => {
  const { id } = useParams();
  const navigate = useNavigate();
//handles if no posts was found
  const post = posts.find(p => p.id === Number(id));
  if (!post) return <div className="w-full min-h-screen max-w-4xl bg-white/80 rounded-4xl text-4xl text-center text-gray-700 font-bold pt-12 mx-auto flex flex-col leading-20">Post not found<br/>Try again!<br />Hint:Try using VPN.</div>

  const author = AUTHORS.find(a => a.id === post.userId);

  return (
    <div className="w-full min-h-screen max-w-4xl mx-auto flex flex-col">
  {/* Title */}
  <div className="bg-[#3d5e7e]/85 text-white rounded-t-lg px-8 flex-1 flex flex-col justify-end pb-6">
    {/* back to main page button */}
    <button
      onClick={() => navigate(-1)}
      className="mb-4 flex items-center gap-2 bg-white/60 px-3 py-2 rounded-full w-fit hover:bg-white/80 transition-colors"
    >
      <ArrowLeft size={18} />
      <span className="text-sm">Back to Posts</span>
    </button>
    {/* post details */}
    <h1 className="text-3xl font-bold mb-3">{post.title}</h1>

    <div className="flex gap-4 text-sm">
      <span className="flex items-center gap-1">
        <User size={14} /> {author?.name || 'Unknown'}
      </span>
      <span className="flex items-center gap-1">
        <Calendar size={14} /> Sun, Agosto 04th, 2025
      </span>
    </div>
  </div>

  {/* Body*/}
  <div className="bg-white/90 rounded-b-lg px-8 py-6 flex-1 overflow-y-auto">
    <p className="whitespace-pre-wrap leading-relaxed">{post.body}</p>
  </div>
</div>
  );
};

export default PostDetail;
