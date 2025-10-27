import { useEffect, useState } from 'react'
import { IoMdArrowRoundForward } from "react-icons/io";
import { IoMdArrowRoundBack } from "react-icons/io";
import { API } from "../apiConfig";
import { useNavigate } from 'react-router-dom';


export default function Category() {

  const [ categories, setCategories ] = useState([]);

  const [ Slide , setSlide ] = useState(0);
  const navigate = useNavigate();

  const fetchCategory = async () => {

    const response = await fetch(API.CATEGORIES);  // api - on - local server 

    const data = await response.json();   
    
    setCategories(data);

  }

  useEffect(

    () => {
   
      fetchCategory();


    }, []
  )

  const prevSlide = () => {

    if( categories.length-8 === Slide) return false;

    setSlide(Slide + 3);

  }
  
  const nextSlide = () => {


    if( Slide === 0) return false;
  
    setSlide(Slide - 3);  

  }
  

  return (

    <div className='max-w-[1200px] p-2 mx-auto  ' >

      <div className='flex items-center justify-between mt-2 '>

        <div className='font-bold'>  Whats on your mind?  </div>

             <div className='flex '>
             
                 <div className='  cursor-pointer 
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
    
        </div>
    
        <div className='flex  overflow-hidden cursor-pointer ' >
        
         {categories.map((cat, index) => {
            return (
              <div
                onClick={() => navigate('/orders-categories', { state: { item: cat.path || cat.name || cat.title } })}
                style={{
                  transform: `translateX(-${Slide * 100 }%)`
                }}
                key={index}
                className='w-[145px] shrink-0 duration-500 cursor-pointer'
              >
                <img src={API.BACKEND_IMAGES + cat.image} alt={cat.path} />
              </div>
            )
         })}

        </div>  

      <hr className=' border-t-2 ' />  

     </div>

)
}
