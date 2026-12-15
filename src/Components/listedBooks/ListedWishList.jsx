import React, { useContext } from 'react';
import { BookContext } from '../../context/BookProvier';
import BookCard from '../ui/BookCard';

const ListedWishList = () => {
    const { wishList } = useContext(BookContext);
    if (wishList.length === 0) {
        return (
            <div className="bg-gray-200 flex flex-col items-center justify-center text-center py-16 px-6 bg-base-100 rounded-2xl border border-base-300 shadow-sm">

                <div className="bg-green-50 p-5 rounded-full mb-5">
                    <span className="text-5xl">📚</span>
                </div>

                <h2 className="text-2xl font-bold text-gray-800">
                    Your Wishlist is Empty
                </h2>

                <p className="text-gray-500 mt-3 max-w-sm">
                    You haven't added any books to your wishlist yet.
                    Discover your next favorite book and save it here!
                </p>

                <button className="btn btn-success mt-6 rounded-full px-8">
                    Explore Books
                </button>

            </div>
        )
    }
    return (
        <div className='container mx-auto'>
            <div className='grid grid-cols-3 gap-4'>
                {
                    wishList.map(book => (
                        <BookCard book={book}></BookCard>)
                    )
                }
            </div>
        </div>
    );
};

export default ListedWishList;