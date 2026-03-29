import React from "react";
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
  const imageUrl = appwriteService.getFilePreview(featuredImage);

  return (
    <Link to={`/post/${$id}`}>
      <div className="w-full h-full bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
        {/* IMAGE CONTAINER */}
        <div className="w-full aspect-video overflow-hidden bg-gray-50 flex items-center justify-center">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <div className="flex flex-col items-center gap-2 text-gray-400">
               <span className="text-xl font-bold">BlogDiary</span>
               <span className="text-xs">No preview available</span>
            </div>
          )}
        </div>

        <div className="p-5">
           <h2 className="text-xl font-bold text-gray-800 line-clamp-2 leading-snug">{title}</h2>
           <div className="mt-4 flex items-center overflow-hidden text-blue-600 font-semibold text-sm group">
              Read More
              <span className="ml-1 transition-transform group-hover:translate-x-1">→</span>
           </div>
        </div>
      </div>
    </Link>
  );
}

export default PostCard;
