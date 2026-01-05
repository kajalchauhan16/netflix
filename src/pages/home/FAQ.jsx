import React, { useState } from "react";

// import { useState } from "react";

const FAQ = () => {
  const [isOpen, setIsOpen] = useState(null);
  const toggleFAQ = (index) => {
    setIsOpen(isOpen === index ? null : index);
  };

  const faqs = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices. You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649/month.",
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles. You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.",
    },
    {
      question: "How do I cancel?",
      answer:
        "Netflix is flexible. You can easily cancel your account online in two clicks. There are no cancellation fees – start or stop your account anytime.",
    },
    {
      question: "What can I watch on Netflix?",
      answer:
        "Netflix has an extensive library of feature films, documentaries, shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
    },
    {
      question: "Is Netflix good for kids?",
      answer:
        "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and films in their own space. Kids profiles come with PIN-protected parental controls that let you restrict the maturity rating of content kids can watch and block specific titles you don’t want kids to see.",
    },
  ];

  return (
    <div className="faq-container px-5 md:px-20 bg-black text-white">
      <h2 className="font-bold text-xl mb-2 md:text-2xl">
        Frequently Asked Questions
      </h2>
      <div className="faq-list  ">
        {faqs.map((faq, index) => (
          <div key={index} className=" mb-5 bg-[#333333] ">
            <div
              className="faq-question cursor-pointer font-bold p-5 text-xl md:text-2xl  border-b-2 bg-[#333333]  shadow-2xl border-black "
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
            </div>
            {isOpen === index && (
              <div className="faq-answer p-5 text-xl">{faq.answer}</div>
            )}
          </div>
        ))}
      </div>

      <p className="text-center ">
        Ready to watch? Enter your email to create or restart your membership.
      </p>

      <div className="flex flex-col md:flex-row justify-center items-center mt-5 gap-5">
        <input
          type="text"
          placeholder="Email address"
          className="p-4 bg-black ring rounded-md  ring-[#808080] w-xs md:w-sm"
        />
        <button className="flex flex-row gap-2 bg-red-500 text-white text-xl rounded-md font-bold px-6 py-4 cursor-pointer whitespace-nowrap">
          {" "}
          Get Started
          <svg
            className="w-6 h-6 text-white "
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m9 5 7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default FAQ;

