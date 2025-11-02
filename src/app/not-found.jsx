import Link from "next/link";
import React from "react";

export default function NotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-red-500">404 - Page Not Found</h1>
      <p className="text-gray-600 mt-2">Sorry, we couldn’t find this page.</p>
      <Link href='/' className=" p-3 mt-5 bg-blue-200 rounded-xl">Go to Home</Link>
    </div>
  );
}
