"use client";

import React, { useState } from "react";

export default function BannerSection() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  return (
    <>
      {isEnquiryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
          <div className="w-full max-w-[420px] rounded-lg bg-white p-6 shadow-xl">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Enquiry now</h2>
              <button
                type="button"
                className="text-2xl leading-none text-gray-500 hover:text-black"
                onClick={() => setIsEnquiryOpen(false)}
                aria-label="Close enquiry form"
              >
                x
              </button>
            </div>

            <form className="space-y-4">
              <div>
                <label
                  className="mb-1 block text-sm font-medium"
                  htmlFor="name"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-black"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label
                  className="mb-1 block text-sm font-medium"
                  htmlFor="email"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className="w-full rounded border border-gray-300 px-3 py-2 outline-none focus:border-black"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label
                  className="mb-1 block text-sm font-medium"
                  htmlFor="message"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full resize-none rounded border border-gray-300 px-3 py-2 outline-none focus:border-black"
                  placeholder="Write your message"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded bg-black px-4 py-2 font-medium text-white"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}

      <section
        className="flex min-h-[520px] w-full flex-col items-center justify-center bg-cover bg-center px-4 text-center"
        style={{
          backgroundImage:
            "url('https://images-assets.nasa.gov/image/art002e009285/art002e009285~large.jpg?w=1920&h=1280&fit=clip&crop=faces%2Cfocalpoint')",
        }}
      >
        <h1 className="text-3xl text-white">
          Thats one small step for a man, one giant leap for mankind
        </h1>
        <button
          type="button"
          className="mt-6 bg-white p-3 text-center"
          onClick={() => setIsEnquiryOpen(true)}
        >
          Read More
        </button>
      </section>
    </>
  );
}
