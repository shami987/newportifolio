import robot from "../assets/robot.jpg";
import sh from "../assets/sh.jpg";

function About(){
    return(
        <section
        id="about"
        className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-16">
         
         {/*Left side(image)*/}
         <div className="relative md:w-1/2flex justify-center items">
         {/* Background Shape */}
        {/* <div className="absolute bg-gradient-to-tr from-purple-600 to-pink-500 w-96 h-64 rounded-[4rem] rotate-6 opacity-80 -z-10"></div> */}

        {/*Robot Image*/}
        <img src={sh} alt="robot" className="w-60 md:w-72 z-10 rounded-xl" />

       
        

     
      </div>

      {/* Right side (text) */}
      <div className="md:w-1/2 mt-10 md:mt-0 text-center md:text-left space-y-5">
        <h2 className="text-4xl font-bold text-white">About Me</h2>
        <p className="text-gray-300 max-w-lg">
         I’m Cephas Shami, a Business Information Technology graduate passionate about creating digital solutions that make life easier.
         I specialize in Node.js, React.js and MongoDB, building modern, responsive, and user-friendly web applications.
         Currently, I’m doing an internship as a full-stack web developer, where I’m gaining hands-on experience in both front-end and back-end development.
         My goal is to grow into a professional software engineer who develops impactful and efficient systems that solve real-world problems.
        </p>

        <button className="border-2 border-purple-400 px-6 py-2 rounded-full hover:bg-purple-500 hover:text-white transition">
          Learn More
        </button>

         </div>
        </section>
    );
}
export default About;