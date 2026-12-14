import React, { use } from 'react';
import BookCard from '../ui/BookCard';


const booksPromise = fetch("/booksData.json").then(res => res.json());

const AllBooks = () => {
    const books = use(booksPromise);
    return (
        <div className='container mx-auto'>
            <h2 className="text-3xl md:text-4xl font-extrabold text-center tracking-tight">
                Explore <span className="text-[#23BE0A]">Books</span>
            </h2>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center space-y-6 my-6 container'>
                {
                    books.map((book) => {
                        return (
                            <BookCard key={book.bookId} book={book}></BookCard>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default AllBooks;