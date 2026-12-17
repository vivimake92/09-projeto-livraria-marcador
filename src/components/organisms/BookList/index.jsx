import styles from "./book-list.module.css";

import BookCard from "../../molecules/BookCard";

export default function BookList({ books }) {
  return (
    <ul className={styles.list}>
      {books.map((book) => (
        <li className={styles.item} key={book.id}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  );
}
