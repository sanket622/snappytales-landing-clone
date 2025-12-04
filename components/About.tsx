'use client';

import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 lg:py-32 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Why Choose Snappy Tales?
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                We believe everyone has a story worth telling. Snappy Tales empowers creators,
                businesses, and individuals to share their narratives in beautiful, engaging formats
                that captivate audiences.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With our intuitive platform, you can transform your ideas into stunning visual stories
                that resonate with your audience and drive meaningful engagement.
              </p>

              {/* Feature List */}
              <div className="space-y-4">
                {[
                  'No coding skills required',
                  'Professional templates and designs',
                  'Real-time collaboration',
                  'Advanced analytics and insights',
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <svg
                      className="w-6 h-6 text-blue-600 mr-3 flex-shrink-0 mt-0.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700 text-lg">{item}</span>
                  </div>
                ))}
              </div>

              <button className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Learn More
              </button>
            </div>

            {/* Image/Visual Placeholder */}
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center text-white p-8">
                  <svg
                    className="w-24 h-24 mx-auto mb-4 opacity-80"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                  <p className="text-xl font-semibold">Visual Storytelling</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

