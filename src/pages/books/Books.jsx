import React, { useContext } from 'react';
import { BookContext } from '../../context/BookProvier';

const Books = () => {
    const { storedBook } = useContext(BookContext);
    console.log(storedBook);
    return (
        <div>
            Books
        </div>
    );
};

export default Books;