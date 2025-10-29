import { FaGithub, FaLinkedin, FaInstagram} from "react-icons/fa";
import React from 'react'

function SocialIcons() {
  return (
    <div className="flex space-x-5 pt-3">
    <a href="#" className="bg-purple-700 p-3 rounded-full hover:bg-purple-500 transition"><FaGithub/></a>
    <a href="#" className="bg-blue-600 p-3 rounded-full hover:bg-blue-500 transition"><FaLinkedin/></a>
    <a href="#" className="bg-pink-500 p-3 rounded-full hover:bg-pink-400 transition"><FaInstagram/></a>
      
    </div>
  )
}
export default SocialIcons;
