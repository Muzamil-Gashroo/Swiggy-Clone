import { useEffect, useState } from 'react'
import { IoMdArrowRoundForward } from "react-icons/io";
import { IoMdArrowRoundBack } from "react-icons/io";
import Card from "./Card";
import { useContext } from "react";
import { LocationContext } from "./LocationContext";
import { API } from "../apiConfig";

export default function TopRes(  )
 {

  const [ Slide , setSlide ] = useState(0);  
  
  const { locationName } = useContext(LocationContext);

  const [data,setData] = useState([]);

  const fetchTopRestaurants = async ()=>{

    const response = await fetch(API.TOP_RESTAURANTS); // api

    const apiData = await response.json();

    setData(apiData);

  }

  useEffect(

    ()=>{

      fetchTopRestaurants();

    },[]

  )


  const prevSlide = () => {


    if( Slide == 800 ) return false;

    setSlide(Slide + 100);

  }
  
  const nextSlide = () => {

    
    if( Slide == 0) return false;
    
    setSlide(Slide - 100);  

  }
  

  return (  

    <div className='max-w-[1200px] p-4 mx-auto '  >

            <div className='flex mb-4 mt-6 items-center justify-between'>
       
               <div className='font-bold'>  Top restaurant chains {locationName && `in ${locationName}`}   </div>
       
                    <div className='flex '>
                    
                        <div className=' cursor-pointer 
                        flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 '
                       
                        onClick={nextSlide}
                        
                        > 
                       
                        <IoMdArrowRoundBack /> 
                        
                        </div>
                       
                        <div className=' cursor-pointer 
                        flex justify-center items-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full mx-2 '
                        onClick={prevSlide}
                        > 
                        
                         <IoMdArrowRoundForward /> 
                        
                        </div>
           
                     </div>
           
               </div >
       
       {/* 25% */}

       <div className='flex gap-2 overflow-hidden  cursor-pointer ' >
            
          {


            data.map(
            
              ( d,i )=>{

                 return <div className=' duration-500 ' style={{ transform: `translateX(-${Slide}%)` }} >

                   <Card {...d} key={i} /> 

                 </div>

              }
            )
          }

       </div>
      
       
       <hr className=' mt-8 border-t-2 ' />  
       
    </div>
  )
}
