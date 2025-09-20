import React from 'react';
import image from '../assets/404.png';

const PageNotFound = () => {
  return (
    <div className="flex items-center justify-center h-screen w-screen bg-black overflow-hidden">
      <img
        src={image}
        alt="404 - Page Not Found"
        className="max-w-screen h-full object-contain"
      />
    </div>
  );
};

export default PageNotFound;
