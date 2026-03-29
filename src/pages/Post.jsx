import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import appwriteService from "../appwrite/config";
import { Button, Container } from "../components";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
  const [post, setPost] = useState(null);
  const { slug } = useParams();
  const navigate = useNavigate();

  const userData = useSelector((state) => state.auth.userData);

  const isAuthor = post && userData ? post.userId === userData.$id : false;

  useEffect(() => {
    if (!slug) {
      navigate("/");
      return;
    }

    appwriteService.getPost(slug).then((res) => {
      if (res) setPost(res);
      else navigate("/");
    });
  }, [slug, navigate]);

  const deletePost = async () => {
    if (!post) return;

    const status = await appwriteService.deletePost(post.$id);
    if (status) {
      if (post.featuredImage) {
        await appwriteService.deleteFile(post.featuredImage);
      }
      navigate("/");
    }
  };

  if (!post) return null;

  return (
    <div className="py-4 sm:py-6 md:py-8">
      <Container>
        {/* IMAGE */}
        <div className="relative w-full mb-6">
          <div
            className="
        w-full
        h-52 sm:h-64 md:h-80 lg:h-96
        overflow-hidden
        rounded-xl
        border
        bg-gray-200
      "
          >
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {isAuthor && (
            <div
              className="
          absolute
          top-3 right-3
          sm:top-6 sm:right-6
          flex flex-col sm:flex-row
          gap-2
          bg-white/70 backdrop-blur
          p-2 rounded-lg
        "
            >
              <Link to={`/edit-post/${post.$id}`}>
                <Button
                  bgColor="bg-green-500"
                  className="w-full sm:w-auto text-sm"
                >
                  Edit
                </Button>
              </Link>

              <Button
                bgColor="bg-red-500"
                onClick={deletePost}
                className="w-full sm:w-auto text-sm"
              >
                Delete
              </Button>
            </div>
          )}
        </div>

        {/* TITLE */}
        <div className="mb-6 sm:mb-8 text-center sm:text-left">
          <h1
            className="
            text-3xl
            sm:text-4xl
            md:text-5xl
            font-extrabold
            text-gray-900
            leading-[1.1]
            tracking-tight
            break-words
          "
          >
            {post.title}
          </h1>
          <div className="mt-4 h-1 w-20 bg-blue-600 rounded-full mx-auto sm:mx-0"></div>
        </div>

        {/* CONTENT */}
        <div
          className="
      browser-css
      prose
      prose-sm
      sm:prose-base
      lg:prose-lg
      max-w-none
    "
        >
          {parse(post.content)}
        </div>
      </Container>
    </div>
  );
}
