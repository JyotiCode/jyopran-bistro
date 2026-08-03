"use client"
import {useEffect, useState} from "react";
import {MapPin, Clock3, Phone} from "lucide-react";

interface Settings{
     address: string;
     openingTime: string;
     closingTime: string;
     phone: string;
}

export default function TopNavbar() {

    const[settings, setSettings]=useState<Settings>({address: "",
     openingTime: "",
     closingTime: "",
     phone: "",
    });

    useEffect(()=>{
     fetch("/data/settings.json")
     .then((res)=> res.json())
     .then((data)=>setSettings(data));
    },[])

  return (
    <div className="hidden lg:block bg-transparent  border-b border-gray-700 text-gray-300 text-sm xl:text-base max-w-7xl mx-auto
 ">
     <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8 xl:px-10 2xl:px-12 py-3">
          {/* Address */}
          <div className="flex items-center gap-2 xl:gap-3 min-w-0">
               <MapPin className="w-4 h-4 text-yellow-500 flex-shrink-0"/>
               <span className="truncate max-w-sm xl:max-w-lg"> {settings.address}</span>
          </div>

          {/* Opening Hours */}
          <div className="hidden md:flex items-center gap-2 xl:gap-3">
               <Clock3  className="w-4 h-4 text-yellow-500 flex-shrink-0"/>
               <span>Daily : {settings.openingTime} - {settings.closingTime}</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-2 xl:gap-3 whitespace-nowrap">
               <Phone  className="w-4 h-4 text-yellow-500 flex-shrink-0"/>
               <span>{settings.phone}</span>
          </div>

     </div>
      
    </div>
  );
}
