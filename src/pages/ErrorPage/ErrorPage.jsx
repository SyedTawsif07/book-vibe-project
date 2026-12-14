
import React from 'react';
import { Link } from 'react-router';

const ErrorPage = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-purple-100 px-6">
            <div className="text-center max-w-lg">

                <div className="text-9xl font-extrabold text-indigo-600 tracking-widest">
                    404
                </div>

                <div className="mt-4">
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                        Oops! Page Not Found
                    </h1>

                    <p className="mt-4 text-gray-500 text-lg leading-relaxed">
                        The page you're looking for doesn't exist or
                        may have been moved. Let's get you back on track.
                    </p>
                </div>

                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                    <Link
                        to="/"
                        className="px-8 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition duration-300"
                    >
                        ← Back to Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="px-8 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-white transition duration-300"
                    >
                        Go Back
                    </button>
                </div>

                <p className="mt-12 text-sm text-gray-400">
                    Error Code: 404 | Lost in Space 🚀
                </p>

            </div>
        </div>
    );
};

export default ErrorPage;
