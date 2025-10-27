import { useState } from 'react'
import { RxCaretDown } from "react-icons/rx";
import { IoIosSearch } from "react-icons/io";
import { IoHelpBuoyOutline } from "react-icons/io5";
import { IoPersonOutline } from "react-icons/io5";
import { RxCross1 } from "react-icons/rx";
import { CiGps } from "react-icons/ci";
import { useNavigate } from "react-router-dom"
import { useContext } from "react";
import { LocationContext } from "./LocationContext";




export default function Header() {

  
  
  const { locationName, setLocationName } = useContext(LocationContext);
  const [toggle , setToggle ] = useState(false);  
  const navigate = useNavigate();


  const showSideMenu = ()=>{

    setToggle(true);
  }

  const hideSideMenu = () => {

   setToggle(false);

  }

 const getUserLocation = () => {

    if (!navigator.geolocation) {

      setLocationName("Geolocation not supported.");
      
      return;
    }

    

    navigator.geolocation.getCurrentPosition(
      
      async (position) => {

        const { latitude, longitude } = position.coords;

        try {
          
          const res = await fetch(

            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
          
          );

          const data = await res.json();

          const place =
            data.address.city ||
            data.address.town ||
            data.address.village ||
            data.address.state ||
            "Unknown location";

          setLocationName(place);
        } catch (err) {
          setLocationName("Error getting location name.");
        }
        
        setToggle(false); 
      }, 

      (error) => {
        setLocationName("Permission denied or unavailable.");
        
      }
    );
  };


const links = [
  { 
    icon: <IoIosSearch />,
    name: "Search",
    action: ()=>{navigate("/search")}
  },
  {
    icon: <IoHelpBuoyOutline />,
    name: "Orders",
    action: ()=>{navigate("/orders")}
  },
  {
    icon: <IoPersonOutline />,
    name: "SignIn",
    action: () => { navigate("/auth") }
    
  },
];  



  return (

  <>

      <div
        
        className='black-overlay w-full h-full fixed top-0 left-0 duration-500 z-[9999]'
        onClick={hideSideMenu}
        style={{
        opacity: toggle ? 1 : 0,
        visibility: toggle ? "visible" : "hidden"

      }}>

      <div

        onClick={(e) => {
        e.stopPropagation();
        }}
        className='w-[500px] bg-white h-full absolute top-0 left-0 duration-[400ms] z-[10000]'
        style={{
        left: toggle ? '0%' : "-100%"
        }}>
            
            <div className=' ml-[170px] ' >

                 <div className=' mt-[35px] w-[290px] ' onClick={hideSideMenu} > <RxCross1 /> </div>


            </div>

            <div onClick={getUserLocation}  className=' p-5 border ml-[170px] w-[290px] border-grey-400 mt-[25px]' >
              
              <div className=' flex gap-2 items-center  ' >

                <div> <CiGps /> </div>

                <div className='font-semibold text-[14px] ' > Get current location </div>


            </div>
            
            <div className=' flex ml-6 text-[13px] text-[#02060c80] ' >  Using GPS </div>

            </div>

      </div>

      </div>


  <header className='p-2 shadow-xl text-[#686b78] sticky top-[0] bg-white z-[99]  ' > 
 
    <div className='max-w-[1200px] mx-auto flex items-center' >   

         <div className='w-[100px]'>

             <img className=' transition-transform duration-400 ease-in-out transform hover:scale-110 h-[80px] w-[80px] '
              src="images/swiggy-icon.webp" alt="Swiggy logo" />
 
          </div> 

        <div className=' '>
           
                <span onClick={()=>{setToggle(true)}} className=' font-bold border-b-[3px] hover:text-[#fc8019] border-[black] hover:border-[#fc8019] '> {locationName === "" ? "Other" : locationName} </span>

                
                <RxCaretDown fontSize={25} onClick={showSideMenu} className='inline text-[#ff5200] '/>

        </div>

           <nav className="flex list-none gap-10 ml-auto text-[15px] font-semibold">

               {links.map((link, index) => (
               <li key={index}>
               {link.url ? (
               <a
               href={link.url}
               rel="noopener noreferrer"
               className="flex items-center gap-2 hover:text-[#fc8019] cursor-pointer"
              >
               {link.icon}
               {link.name}
               {link.sup && <sup className="text-[12px] text-[#fc8019]">{link.sup}</ sup>}
               </a>
               ) : (
               <button
               onClick={link.action}
               className="flex items-center gap-2 hover:text-[#fc8019] cursor-pointer"
              >
               {link.icon}
               {link.name}
               </button>
               )}
               </li>
               ))}


           </nav>

    
    </div>  
  </header>

  </>
)
}

