import React, { useContext, useState } from 'react';
import { useLoaderData, useParams } from 'react-router';
import { BookContext } from '../../context/BookProvier';

const BookDetails = () => {
    const { id } = useParams();
    const books = useLoaderData();
    const expectedBook = books.find(book => book.bookId == Number(id));
    const { bookName,
        author,
        image,
        review,
        totalPages,
        rating,
        category,
        tags,
        publisher,
        yearOfPublishing
    } = expectedBook;

    const { handleMarkAsRead, handleWishList } = useContext(BookContext);
    console.log(handleMarkAsRead);


    return (
        <div className="grid grid-cols-2 bg-base-100 shadow-sm p-6 gap-6 container mx-auto space-y-3 my-10">
            <figure className="w-full flex items-center justify-center bg-gray-100 rounded-xl">
                <img
                    src={image}
                    alt={bookName}
                    className="w-full object-contain h-[400px]"
                />
            </figure>

            <div className="card-body space-y-3">
                <h2 className="card-title text-4xl font-bold">{bookName}</h2>

                <p className="text-gray-500 text-xl font-semibold">By: {author}</p>

                <div className="flex gap-2 flex-wrap">
                    {tags.map(tag => (
                        <span key={tag} className="badge badge-outline text-green-600">
                            {tag}
                        </span>
                    ))}
                </div>

                <p className="text-gray-600">{review}</p>

                <div className="flex flex-wrap gap-4 border-y py-3">
                    <span className="badge badge-secondary">{category}</span>
                    <span>⭐ {rating}</span>
                    <span>{totalPages} Pages</span>
                </div>

                <div className="flex flex-wrap justify-between text-sm text-gray-500">
                    <span>Publisher: {publisher}</span>
                    <span>Published: {yearOfPublishing}</span>
                </div>

                <div className="flex flex-wrap gap-3 mt-4">
                    <button onClick={() => handleMarkAsRead(expectedBook)} className="btn bg-[#23BE0A] text-white border-none hover:bg-green-700 rounded-lg px-6">
                        Mark as Read
                    </button>

                    <button onClick={() => handleWishList(expectedBook)} className="btn btn-outline border-green-600 text-green-600 hover:bg-green-600 hover:text-white rounded-lg px-6">
                        Add to Wishlist
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;