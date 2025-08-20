import React from 'react';

export const About = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-between px-8 py-12 bg-white min-h-screen gap-8">
      {/* Text Section */}
      <div className="lg:w-1/2">
        <h1 className="text-4xl font-bold text-yellow-600 mb-4 font-serif">
          About Us
        </h1>
        <p className="text-gray-700 leading-relaxed text-lg">
          At Relax Chair, we've been committed to providing reliable products that meet the highest standards of excellence. We understand that a well-designed office is the foundation of productivity, collaboration, and success.
          <br /><br />
          That's why we specialize in providing reliable, high-quality office furniture solutions that elevate your workspace. With years of experience in the industry, we offer a wide range of durable, functional, and stylish furniture designed to meet the diverse needs of businesses, from startups to large corporations.
          <br /><br />
          Our commitment to excellence ensures that every piece is built to last, delivering both comfort and performance. Whether you're outfitting a home office or transforming a corporate headquarters, we are dedicated to providing powerful solutions that help you create a workspace that works as hard as you do. Trust Relax Chair to provide the furniture that supports your success.
        </p>
      </div>

      {/* Image Section */}
      <div className="lg:w-1/2">
        <img
          src="https://www.relaxchair.pk/img7.jpg"
          alt="About Relax Chair"
          className="w-full rounded-xl shadow-lg object-cover"
        />
      </div>
    </div>
  );
};
