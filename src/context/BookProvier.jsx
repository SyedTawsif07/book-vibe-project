import React, { createContext, useState } from 'react';
import { useContext } from 'react';
import { toast } from 'react-toastify';

export const BookContext = createContext();

const BookProvier = ({ children }) => {

    const [storedBook, setStoredBook] = useState([]);
    const [wishList, setWishList] = useState([]);
    const handleMarkAsRead = (currentBook) => {
        const isExistedBook = storedBook.find(book => book.bookId === currentBook.bookId);

        if (isExistedBook) {
            toast.error("The book is already existed in the list");
        }
        else {
            setStoredBook([...storedBook, currentBook]);
            toast.success(`${currentBook.bookName} is added to the list`);
        }
        console.log(currentBook, storedBook, "StoredBook");
    }
    const handleWishList = (currentBook) => {
        const isExistedBook = wishList.find(book => book.bookId === currentBook.bookId);
        const isExistInReadList = storedBook.find((book) => book.bookId === currentBook.bookId);
        if (isExistInReadList) {
            toast.error("This book is already exist in book list.");
            return;
        }

        if (isExistedBook) {
            toast.error("The book is already existed in the list");
        }
        else {
            setWishList([...wishList, currentBook]);
            toast.success(`${currentBook.bookName} is added to the wish list`);
        }
        console.log(currentBook, storedBook, "StoredBook");
    }


    const bookContext = useContext(BookContext);
    console.log(bookContext);

    const data = {
        storedBook,
        setStoredBook,
        handleMarkAsRead,
        wishList,
        handleWishList,
    }


    return (
        <div>
            <BookContext.Provider value={data}>
                {children}
            </BookContext.Provider>
        </div>
    );
};

export default BookProvier;