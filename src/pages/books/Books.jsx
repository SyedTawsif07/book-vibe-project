import React, { useContext } from 'react';
import { BookContext } from '../../context/BookProvier';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import ListedReadList from '../../Components/listedBooks/ListedReadList';
import ListedWishList from '../../Components/listedBooks/ListedWishList';

const Books = () => {
    const { storedBook, wishList } = useContext(BookContext);
    console.log(storedBook, wishList);
    return (
        <div className="container mx-auto px-4 py-10">
            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                        My Books
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Organize your reading journey in one place.
                    </p>
                </div>

                <Tabs>
                    <TabList className="flex gap-3 border-b border-gray-200 mb-8">
                        <Tab className="px-6 py-3 cursor-pointer text-gray-500 font-medium outline-none"
                            selectedClassName="text-green-600 border-b-2 border-green-600">
                            Read Books
                        </Tab>

                        <Tab className="px-6 py-3 cursor-pointer text-gray-500 font-medium outline-none"
                            selectedClassName="text-green-600 border-b-2 border-green-600">
                            Wishlist
                        </Tab>
                    </TabList>

                    <TabPanel>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-8">
                            <ListedReadList></ListedReadList>
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 md:p-8">
                            <ListedWishList></ListedWishList>
                        </div>
                    </TabPanel>
                </Tabs>

            </div>
        </div>
    );
};

export default Books;