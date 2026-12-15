import React from 'react';
import { Link } from 'react-router';

const BookCard = ({ book }) => {
    return (
        <Link to={`bookDetails/${book.bookId}`} key={book.bookId} className="card bg-base-100 w-full max-w-sm shadow-md p-3">
            <figure className="bg-base-200 rounded-2xl p-3">
                <img
                    src={book.image}
                    alt={book.bookName}
                    className="h-52 object-contain"
                />
            </figure>

            <div className="card-body px-2 py-3">
                <div className="flex gap-2 flex-wrap">
                    {
                        book.tags.map((tag, ind) => (
                            <div key={ind} className="badge badge-outline text-green-600">
                                {tag}
                            </div>
                        ))
                    }
                </div>

                <h2 className="card-title text-xl font-bold">
                    {book.bookName}
                </h2>

                <p className="text-gray-500 font-bold">By: {book.author}</p>

                <div className="flex justify-between items-center border-t border-b py-2">
                    <span className="badge badge-secondary font-semibold">{book.category}</span>
                    <span className='font-semibold'>⭐ {book.rating}</span>
                </div>

                <div className="flex justify-between text-sm text-gray-500">
                    <span className='font-semibold'>{book.yearOfPublishing}</span>
                    <span className='font-semibold'>{book.totalPages} Pages</span>
                </div>

                <button className="btn btn-outline btn-success btn-sm mt-2">
                    View Details
                </button>
            </div>
        </Link>
    );
};

export default BookCard;