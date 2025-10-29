import React from 'react'
import sh from "../assets/sh.jpg";
import SocialIcons from './SocialIcons';
import Button from './Button';

function Hero() {
  return (
<section
id="home"
className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 flex-grow pt-28">
{/*Left side*/}
<div className="md:w-1/2 space-y-4">
<h1 className="text-4xl font-bold">SHAMI Cephas</h1>
<h2 className="text-purple-500 text-xl font-semibold">Frontend Developer</h2>
<p className="text-gray-400 max-w-md">
 Hi, I’m Cephas Shami, a passionate Full-Stack Web Developer who enjoys turning ideas into interactive, responsive, and user-friendly web experiences.
</p>

<SocialIcons/>
<Button text="Download CV"/>

</div>
{/*Right side*/}
<div classNmae="md:w-1/2 flex justify-center mt-10 md:mt-0">
<div className="relative">
    <div className="absolute bg-gradient-to-tr from-purple-600 tp-pink-500 w-80 h-80 rounded-lg rotate-45 top-10 -z-10 opacity-70"></div>
    <img src={sh} alt="sh" className="w-64 md:w-50 relative z-10 rounded-xl" />
</div>

</div>
</section>
  )
}
export default Hero;
