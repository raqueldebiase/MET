import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-gray-100 pt-24 pb-8">
      <div className="container mx-auto px-4">
        {/* Grid layout for About and other sections */}
        <div className="md:gap-8 md:grid md:grid-cols-2 text-gray-500">
          {/* About section */}
          <div className="text-left mb-8 md:mb-0 md:w-2/4">
            <h3 className="text-lg mb-2">About</h3>
            <p className="text-sm text-justify">
              The works displayed are from the collection of The Metropolitan Museum of Art, New York. The museum shares its data under Creative Commons Zero (CC0), as part of its Open Access policy. The images are of works in the public domain., you can freely copy, modify, and distribute these images, even for commercial purposes. Public domain data for this object can also be accessed using the Met&apos;s Open Access API.
            </p>
          </div>

          {/* Contacts, MET Info, and Links */}
          <div className="md:grid md:grid-cols-3 gap-8 justify-center">
            {/* Contacts section */}
            <div className="text-left mb-8 md:mb-0">
              <h3 className="text-lg mb-2">Contacts</h3>
              <a href="https://raqueldebiase.com/" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-white text-sm">
                raqueldebiase.com
              </a>
              <div className="mt-2">
                <a href="https://www.linkedin.com/in/raqueldebiase/" className="text-blue-400 hover:underline">LinkedIn</a> | 
                <a href="https://github.com/raqueldebiase" className="text-blue-400 hover:underline"> GitHub</a>
              </div>
            </div>

            {/* MET Info section */}
            <div className="text-left mb-8 md:mb-0">
              <h3 className="text-lg mb-2">The Met</h3>
              <a href="https://www.metmuseum.org/" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-white text-sm">
                metmuseum.org
              </a>
              <div className="mt-2">
                <a href="https://metmuseum.github.io/" className="text-blue-400 hover:underline">Collection API</a>
              </div>
            </div>

            {/* Links section */}
            <div className="text-left mb-8 md:mb-0">
              <h3 className="text-lg mb-2">Links</h3>
              <ul className="space-y-1 text-sm">
                <li><a href="/#gallery" className="hover:underline">Gallery</a></li>
                <li><a href="/#temporary-exhibitions" className="hover:underline">Exhibitions</a></li>
                <li><a href="/#about" className="hover:underline">About this project</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Footer bottom text */}
        <div className="text-center text-gray-500 mt-8 md:mt-24 mb-4">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Raquel De Biase. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
