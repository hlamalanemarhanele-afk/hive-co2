import React from 'react';
import { Camera, ArrowUpRight, Heart } from 'lucide-react';
export default function Footer(){
 return <footer className="footer">
  <div className="footer-main">
   <div className="footer-brand-column"><img className="footer-logo" src="/assets/icons/logo-hive.png" alt="HIVE & CO"/><p>Give. Create. Collect.<br/>A second life for clothing, powered by creativity and community.</p></div>
   <div><span className="footer-label">Explore</span><a href="#gallery">The Gallery</a><a href="#donate">Donate a piece</a><a href="#auctions">Auctions</a></div>
   <div><span className="footer-label">Visit the studio</span><p>Hive Studio<br/>Melville, Johannesburg<br/>South Africa</p><a href="#story">Our story <ArrowUpRight size={15}/></a></div>
   <div><span className="footer-label">Stay in the loop</span><p>Follow the movement and discover what gets a second life.</p><a href="#story"><Camera size={17}/> Instagram</a></div>
  </div>
  <div className="footer-bottom"><span>© {new Date().getFullYear()} HIVE & CO. Demonstration experience.</span><span className="credit">Designed & developed with <Heart size={15} fill="currentColor"/> by <strong>UluntuXD</strong></span></div>
 </footer>;
}
