import Image from "next/image";
import BannerSection from "./components/homeComponents/BannerSection";
import LatestProduct from "./components/homeComponents/LatestProduct";

export default function Home() {
  return (

    <>

    <BannerSection/>
    <LatestProduct/>
    <h1 className="text-3xl font-bold text-center">Welcome to the Home Page</h1>


</>
 );
}


//  dont write use client on page tyhen you cant use page factory and you cant use server component in page if you write use client in page. so dont write use client in page and write use client in component if you want to use client component in page.