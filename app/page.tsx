 
import Hero from "./Home/components/Hero";
import Ourdemo from "./Home/components/Ourdemo";

 
 
 import OurServices from "./Home/components/OurServices";
 import WhyChoose from "./Home/components/WhyChoose";
 import Faq from "./Home/components/Faq";


export default function HomePage() {
  return (
    <main className="m-0 p-0">
       
      <Hero />
       <Ourdemo />
        
            <OurServices />
              <WhyChoose />
              <Faq />
            
    </main>
  );
}

