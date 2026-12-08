import { useState } from "react";
import { books as booksData } from "../constants/mockData";
import BooksCard from "./BooksCard";
import SideCart from "./SideCart";
import SearchBox from "./SearchBox";

function Books() {
  const [liked, setLiked] = useState([]);
  const [books, setBooks] = useState(booksData);
  const [search, setSearch] = useState("");

  const handlerLikedLists = (book, status) => {
    if (status) {
      const newLikedLists = liked.filter((i) => i.id !== book.id);
      setLiked(newLikedLists);
    } else {
      setLiked((like) => [...like, book]);
    }
  };

  const SearchHandler = (search) => {
    if (search) {
      const newBooks = booksData.filter((book) =>
        book.title.toLowerCase().includes(search)
      );
      setBooks(newBooks);
    } else {
      setBooks(booksData);
    }
  };
  return (
    <div>
      <SearchBox
        search={search}
        setSearch={setSearch}
        SearchHandler={SearchHandler}
      />
      <div className="flex flex-col gap-5">
        {books.map((book) => (
          <BooksCard
            key={book.id}
            data={book}
            handlerLikedLists={handlerLikedLists}
          />
        ))}
      </div>
      {!!liked.length && (
        <div>
          <h2>Favorite</h2>
          {liked.map((book) => (
            <SideCart key={book.id} data={book} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Books;
