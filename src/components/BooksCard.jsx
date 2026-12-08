import { useState } from "react";

import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";

function BooksCard({ data, handlerLikedLists }) {
  const { title, author, pages, language, image } = data;
  const [like, setLike] = useState(false);
  const likeHandler = () => {
    handlerLikedLists(data, like);
    setLike((like) => !like);
  };

  return (
    <div className="flex items-center gap-2 p-3 rounded-xl bg-[#303030]">
      <img className="max-h-24 rounded-sm" src={image} alt={image} />
      <div className="flex flex-col w-full justify-center">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-xl">{title}</h3>
          <button onClick={likeHandler} className="p-2">
            {like ? (
              <HeartSolid className="w-6 h-6 text-red-600" />
            ) : (
              <HeartOutline className="w-6 h-6 text-gray-400" />
            )}
          </button>
        </div>
        <p className="font-medium">{author}</p>
        <div className="flex gap-3 items-center">
          <p className="text-sm text-white/40 font-medium">{language}</p>
          <p className="text-sm text-white/40 font-medium">{pages} pages</p>
        </div>
      </div>
    </div>
  );
}

export default BooksCard;
