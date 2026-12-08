import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Search, UserRound, LogOut, LayoutDashboard } from 'lucide-react';

const links = [['Gallery','gallery'],['Donate','donate'],['Auctions','auctions'],['Our story','story']];
export default function Header({ cartCount, onCart, onAccount, user, onLogout, onSearch }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  return <header className="site-header">
    <div className="uxd-credit-strip">Designed with care & creativity by <strong>UluntuXD</strong></div>
    <div className="nav-wrap">
      <a className="brand" href="#home" aria-label="HIVE and CO home"><img src="/hive-co2/assets/icons/logo-hive-dark.png" alt="HIVE & CO" /></a>
      <button className="mobile-toggle icon-button" onClick={() => setOpen(value => !value)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="nav-tools">
        <button className="icon-button search-link" onClick={() => { setSearchOpen(value => !value); setTimeout(() => document.getElementById('header-product-search')?.focus(), 0); }} aria-label="Search the gallery" aria-expanded={searchOpen}><Search size={19}/></button>
        <button className="icon-button bag-button" onClick={onCart} aria-label={`Open shopping bag, ${cartCount} items`}><ShoppingBag size={19}/><span className="cart-count">{cartCount}</span></button>
        {user ? <div className="nav-account"><button className="button button-dark button-small" onClick={onAccount}><LayoutDashboard size={16}/><span>My Hive</span></button><button className="logout-button" onClick={onLogout} aria-label="Log out"><LogOut size={16}/><span>Log out</span></button></div> : <button className="button button-dark button-small" onClick={onAccount}><UserRound size={16}/> My Hive</button>}
      </div>
    </div>
    {searchOpen && <form className="header-search-panel" onSubmit={event => { event.preventDefault(); onSearch?.(searchText); setSearchOpen(false); }}><label htmlFor="header-product-search">SEARCH THE HIVE GALLERY</label><div><input id="header-product-search" value={searchText} onChange={event => setSearchText(event.target.value)} placeholder="Search pieces, creators or styles..." /><button className="button button-dark" type="submit">Search</button></div></form>}
  </header>;
}
