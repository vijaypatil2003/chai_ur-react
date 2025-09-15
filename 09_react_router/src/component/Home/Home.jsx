import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center p-8">
      {/* Heading */}
      <h2 className="text-3xl font-bold mb-6">
        Download Now <span className="block text-xl font-normal">Lorem Ipsum</span>
      </h2>

      {/* Download button */}
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 text-white bg-orange-600 rounded-lg hover:bg-orange-700"
      >
        <span>⬇</span> Download Now
      </Link>

      {/* Images */}
      <div className="mt-10 flex flex-col items-center gap-6">
        <img
          className="w-60"
          src="https://i.ibb.co/5BCcDYB/Remote2.png"
          alt="image1"
        />
        <img
          className="w-40 sm:w-72"
          src="https://i.ibb.co/2M7rtLk/Remote1.png"
          alt="image2"
        />
      </div>

      {/* Bottom text */}
      <h1 className="text-2xl font-medium mt-10">Lorem Ipsum Yojo</h1>
    </div>
  );
}
