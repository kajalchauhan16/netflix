// import React from 'react'

// const Movies = () => {

//   const moviecards =[
//     {
// id:1,
// img:'/card1.webp',

//     },
//      {
// id:2,
// img:'/card2.webp'
//     },
//      {
// id:3,
// img:'/card3.webp'
//     },
//      {
// id:4,
// img:'/card4.webp'
//     }
//     ,
//      {
// id:5,
// img:'/card5.webp'
//     },
//      {
// id:6,
// img:'/card6.webp'
//     },
//      {
// id:7,
// img:'/card7.webp'
//     },
//      {
// id:8,
// img:'/card8.webp'
//     },
//      {
// id:9,
// img:'/card9.webp'
//     },
//      {
// id:10,
// img:'/card10.webp'
//     }
//   ]
//   return (
//    <div className="flex flex-row gap-5 bg-black px-5 md:px-35 text-white py-5">
//   {moviecards.map((card, index) => (
//     <div key={card.id} className="relative min-w-[150px] hover:scale-110 duration-300">
      
//       <img 
//         src={card.img} 
//         className="h-[200px] w-[150px] rounded-md  ring ring-gray-800 shadow-2xl"
//         alt={`movie-${index}`} 
//       />

    
//       <span className="absolute text-6xl font-bold left-0 bottom-0 translate-y-6">
//         {index + 1}
//       </span>

//     </div>
//   ))}
// </div>

//   )
// }

// export default Movies


import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Movies = () => {
  const scrollRef = useRef();


  const moviecards =[
    {
id:1,
img:'/card1.webp',

    },
     {
id:2,
img:'/card2.webp'
    },
     {
id:3,
img:'/card3.webp'
    },
     {
id:4,
img:'/card4.webp'
    }
    ,
     {
id:5,
img:'/card5.webp'
    },
     {
id:6,
img:'/card6.webp'
    },
     {
id:7,
img:'/card7.webp'
    },
     {
id:8,
img:'/card8.webp'
    },
     {
id:9,
img:'/card9.webp'
    },
     {
id:10,
img:'/card10.webp'
    }
  ]


  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -400,
      behavior: "smooth"
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 400,
      behavior: "smooth"
    });
  };

  return (
    <div className="relative bg-black px-5 md:px-40 py-5 border">
      <button 
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-gray-900/70 rounded-full hover:bg-gray-800 z-20"
      >
        <ChevronLeft className="text-white" size={30} />
      </button>

      <button 
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-gray-900/70 p-3 rounded-full hover:bg-gray-800 z-20"
      >
        <ChevronRight className="text-white" size={30} />
      </button>

   
      <div 
        ref={scrollRef}
        className="flex gap-5 overflow-y-hidden overflow-x-hidden  no-scrollbar"
      >
        {moviecards.map((card, index) => (
          <div key={card.id} className="relative min-w-[200px] hover:scale-110 duration-300">
            
            <img 
              src={card.img}
              className="rounded-md  ring ring-gray-800 shadow-2xl"
             alt={`movie-${index}`}
            />

            <span className="absolute text-8xl font-bold -mt-30 text-white translate-y-6">
              {index + 1}
            </span>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Movies;
