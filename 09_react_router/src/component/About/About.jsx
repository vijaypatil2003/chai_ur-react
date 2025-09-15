import React from "react";

export default function About() {
  return (
    <div className="p-8 text-center">
      {/* Image */}
      <img
        className="w-64 mx-auto mb-6"
        src="https://tailus.io/sources/blocks/left-image/preview/images/startup.png"
        alt="About"
      />

      {/* Heading */}
      <h2 className="text-3xl font-bold mb-4">
        React development is carried out by passionate developers
      </h2>

      {/* Paragraphs */}
      <p className="text-gray-700 mb-3">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Eum omnis
        voluptatem accusantium nemo perspiciatis delectus atque autem!
      </p>
      <p className="text-gray-700">
        Nobis minus voluptatibus pariatur dignissimos libero quaerat iure
        expedita at? Asperiores nemo possimus nesciunt dicta veniam.
      </p>
    </div>
  );
}
