
import HeroSection from "@/components/HeroSection";
import CustomHeader from "@/components/ui/CustomHeader";
import Image from "next/image";

export default function Home() {

 
  return (
    <div
      className="w-full h-screen flex flex-col items-center"
      
    >
      

      <CustomHeader className="w-11/12 mt-4 h-16" />
      <HeroSection className="w-11/12 mt-4 h-80"/>
    </div>
  );
}
