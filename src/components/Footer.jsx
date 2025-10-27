
export default function Footer() {
   
    return ( 
     
        <footer className=" bg-[#F0F0F5]  " >


            <div className="max-w-[1200px] mx-auto flex justify-center  gap-5 items-center mx-auto p-6">

                 
                 <div className="font-bold text-[20px] " >

                      For better experience, Download the Swiggy app now

                 </div>
                  

                 <div className=" flex gap-5 " >

                     <a href="https://play.google.com/store/search?q=swiggy&c=apps&hl=en_US" target="_blank"   rel="noopener noreferrer" > <img className=" h-[64px] w-[202px] " src="/images/play_store.png" alt="Play Store" /> </a>   

                     <a href="https://apps.apple.com/in/app/swiggy-food-instamart-dineout/id989540920" target="_blank"   rel="noopener noreferrer"  > <img className=" h-[64px] w-[202px] " src="/images/app_store.png" alt="" /> </a>

                 </div>

           
            </div>

                 <div className="max-w-[1200px] flex mx-auto justify-center gap-[150px] p-10 "> 
                    
                    
                    <div className=" flex-col " >

                         <div className="flex items-center ">

                         <img className=" h-[90px] w-[90px] " src="/images/swiggy-icon.webp" alt="" />

                         <div className= " text-[30px] font-bold text-[#fc8019] "> Swiggy </div>

                         </div> 

                         <div className=" ml-4 "  >© 2025 Swiggy Limited</div>

                       
                    </div>

                    <div className="flex gap-7 items-center "  >

                              <a href="https://www.swiggy.com/corporate/" target="_blank" className="font-bold" > Company </a>
                              <a href="https://www.swiggy.com/support" target="_blank" className="font-bold" > Contact us </a>
                              <a href="https://partner.swiggy.com/login#/swiggy" target="_blank" className="font-bold" > Partner with us </a>
                              <a href="https://blog.swiggy.com/category/press-release/" target="_blank" className="font-bold" > Life at Swiggy </a>
                               

                    </div>


                 </div>  

        </footer>


  )
}
