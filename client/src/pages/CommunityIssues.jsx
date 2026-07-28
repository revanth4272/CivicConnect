import { useEffect, useState, memo } from "react";
import api from "../services/api";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {motion} from "framer-motion";
<Layout>

<motion.div
initial={{ opacity:0, y:15 }}
animate={{ opacity:1, y:0 }}
transition={{ duration:0.35 }}
>

{/* page */}

</motion.div>

</Layout>
function CommunityIssues() {
  const [issues, setIssues] = useState([]);
  // Track complaints the current user has already voted on
  const [myVotes, setMyVotes] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const navigate = useNavigate();

  // Run both fetch calls whenever dependencies modify state
  useEffect(() => {
    fetchIssues();
    fetchMyVotes();
  }, [search, category, sortBy]);

  const fetchIssues = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");
      const response = await api.get(
        "/complaints/approved",
        {
          params: {
            search,
            category
          },
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      let data = response.data;

      if (sortBy === "votes") {
        data.sort(
          (a, b) =>
            (b.vote_count || 0) -
            (a.vote_count || 0)
        );
      }

      if (sortBy === "newest") {
        data.sort(
          (a, b) =>
            new Date(b.created_at) -
            new Date(a.created_at)
        );
      }

      setIssues(data);
    } catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  // Retrieve current account's upvoted logs from the database
  const fetchMyVotes = async () => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");
      const res = await api.get(
        "/my-votes",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setMyVotes(
        res.data.map(
          vote => vote.complaint_id
        )
      );
    }catch(err){

console.error(err);

toast.error(

err.response?.data?.message ||

"Something went wrong."

);

}
  };

  const voteIssue = async (complaintId) => {
    try {
      const token =
        localStorage.getItem("token") ||
        sessionStorage.getItem("token");
      await api.post(
        "/votes",
        {
          complaint_id: complaintId
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success("Vote Recorded 👍");
      
      // Refresh user's local vote lists to instantly register state UI change
      fetchIssues();
      fetchMyVotes();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
        "Voting Failed"
      );
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "approved":
        return "bg-green-100 text-green-700";
      case "in_progress":
        return "bg-blue-100 text-blue-700";
      case "resolved":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <Layout>
      <h1 className="text-2xl
md:text-xl
md:text-2xl
lg:text-3xl
lg:text-4xl font-bold text-[#2D3A2E]">
        Community Issues
      </h1>
      <p className="text-sm
md:text-base
text-gray-500 mt-2">
        Vote for issues affecting your community.
      </p>

      <div className="flex flex-wrap gap-4 mt-8 mb-8">
        <input
          type="text"
          placeholder="Search complaints..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-xl p-3 flex-1"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-xl p-3"
        >
          <option value="">All Categories</option>
          <option value="Road Damage">Road Damage</option>
          <option value="Garbage Collection">Garbage Collection</option>
          <option value="Drainage">Drainage</option>
          <option value="Water Leakage">Water Leakage</option>
          <option value="Street Light">Street Light</option>
          <option value="Traffic Issue">Traffic Issue</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border rounded-xl p-3"
        >
          <option value="newest">Newest</option>
          <option value="votes">Most Voted</option>
        </select>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {issues.length === 0 ? (
          <div className="col-span-2 flex flex-col items-center py-20">
            <img className="
w-full
object-cover
rounded-2xl
"
              src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
              alt="empty"
              className="w-40 mb-6"
              loading="lazy"
decoding="async"
            />
            <h2 className="text-2xl font-semibold">
              No Issues Found
            </h2>
          </div>
        ) : (
          issues.map((issue) => (
            <div
              key={issue.id}
              onClick={() => navigate(`/community-issues/${issue.id}`)}
              className="bg-white rounded-3xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition"
            >
              {issue.image_url && (
                <img className="
w-full
object-cover
rounded-2xl
"
                  src={issue.image_url}
                  alt={issue.title}
                  className="w-full h-56 object-cover"
                  loading="lazy"
decoding="async"
                />
              )}
              <div className="p-5
md:p-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">
                    {issue.title}
                  </h2>
                  <span
                    className={`
                      px-3
                      py-1
                      rounded-full
                      text-sm
                      ${getStatusColor(issue.status)}
                    `}
                  >
                    {issue.status.replaceAll("_", " ")}
                  </span>
                </div>

                <p className="mt-4 text-gray-600 line-clamp-3">
                  {issue.description}
                </p>

                <div className="flex justify-between mt-6 text-sm text-sm
md:text-base
text-gray-500">
                  <span>📍 {issue.location}</span>
                  <span>🏷 {issue.category}</span>
                </div>

                <div className="flex justify-between items-center mt-8">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">👍</span>
                    <span className="font-bold">
                      {issue.vote_count || 0}
                    </span>
                    <span>Votes</span>
                  </div>

                  {(issue.vote_count || 0) >= 10 && (
                    <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm">
                      🔥 Trending
                    </span>
                  )}
                </div>

                {/* Conditional Button disabling/styling depending on myVotes array matches */}
                <button
                  disabled={myVotes.includes(issue.id)}
                  onClick={(e) => {
                    e.stopPropagation();
                    voteIssue(issue.id);
                  }}
                  className={`
                    mt-8
                    w-full
                    rounded-xl
                    py-3
                    text-white
                    transition
                    ${
                      myVotes.includes(issue.id)
                        ? "bg-green-600 cursor-not-allowed"
                        : "bg-[#7A9B76] hover:bg-[#5F805C]"
                    }
                  `}
                >
                  {myVotes.includes(issue.id)
                    ? "✔ Already Voted"
                    : "👍 Vote for this Issue"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </Layout>
  );
}

export default CommunityIssues;