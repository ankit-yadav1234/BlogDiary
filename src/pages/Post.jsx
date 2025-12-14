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

  const isAuthor =
    post && userData ? post.userId === userData.$id : false;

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
    <div className="py-8">
      <Container>

        {/* IMAGE */}
        <div className="w-full mb-6 relative">
          <div className="w-full h-96 overflow-hidden rounded-xl border bg-gray-200 flex justify-center items-center">
            <img
              src={appwriteService.getFilePreview(post.featuredImage)}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>

          {isAuthor && (
            <div className="absolute right-6 top-6 flex gap-3">
              <Link to={`/edit-post/${post.$id}`}>
                <Button bgColor="bg-green-500">Edit</Button>
              </Link>
              <Button bgColor="bg-red-500" onClick={deletePost}>
                Delete
              </Button>
            </div>
          )}
        </div>

        {/* TITLE */}
        <div className="w-full mb-4">
          <h1 className="text-2xl font-bold">{post.title}</h1>
        </div>

        {/* CONTENT */}
        <div className="browser-css">
          {parse(post.content)}
        </div>

      </Container>
    </div>
  );
}
