import React, { createContext, useState } from 'react';
import { useContext } from 'react';

export const BookContext = createContext();

const BookProvier = ({ children }) => {

    const [storedBook, setStoredBook] = useState([]);
    const handleMarkAsRead = (currentBook) => {
        const isExistedBook = storedBook.find(book => book.bookId === currentBook.bookId);

        if (isExistedBook) {
            alert("The book is already existed in the list");
        }
        else {
            setStoredBook([...storedBook, currentBook]);
            alert(`${currentBook.bookName} is added to the list`);
        }
        console.log(currentBook, storedBook, "StoredBook");
    }
    const bookContext = useContext(BookContext);
    console.log(bookContext);

    const data = {
        storedBook,
        setStoredBook,
        handleMarkAsRead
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