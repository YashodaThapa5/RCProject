import React from 'react'
import { FaTiktok, FaInstagram, FaFacebook, FaYoutube } from 'react-icons/fa6'

const FooterPage = () => {
  return (
   <footer className="bg-blue-950 text-white p-6 flex flex-col gap-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 justify-items-center m-4">

        {/* LEFT SECTION */}
        <div>
          <h1 className="text-2xl font-bold mb-4">RC Battleground</h1>
          <p className="text-gray-400">
            RC Battleground is a platform created for RC car enthusiasts to explore trails, participate in events, and connect with the growing RC community. Our goal is to provide an organized space where hobbyists can discover new tracks, share experiences, and enjoy the excitement of RC adventures.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#" className="hover:text-blue-400">Home</a></li>
            <li><a href="#" className="hover:text-blue-400">Gallery</a></li>
            <li><a href="#" className="hover:text-blue-400">Contact Us</a></li>
          </ul>
        </div>

        {/* SOCIAL MEDIA */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Follow Us</h2>
          <div className="flex space-x-5 mt-2 text-2xl">
            <a href="https://www.tiktok.com/@rc_battleground?_r=1&_t=ZS-94ZmvRDOglO" target="_blank" rel="noopener noreferrer" className="hover:text-gray-400"><FaTiktok /></a>
            <a href="https://www.instagram.com/rc_battleground/" target="_blank" rel="noopener noreferrer" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="https://www.facebook.com/share/1HJvzzCA6F/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="hover:text-blue-500"><FaFacebook /></a>
            <a href="https://www.youtube.com/@RCBATTLEGROUND2025" target="_blank" rel="noopener noreferrer" className="hover:text-red-600"><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-gray-500 mt-10 border-t border-gray-800 pt-4">
        © {new Date().getFullYear()} RC Battleground. All rights reserved.
      </div>
    </footer>
  )
}

export default FooterPage