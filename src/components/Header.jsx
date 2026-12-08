import React, { useState } from 'react';
import { Menu, X, ShoppingBag, Search, UserRound, LogOut, LayoutDashboard } from 'lucide-react';

const links = [
  ['Gallery', 'gallery'],
  ['Donate', 'donate'],
  ['Auctions', 'auctions'],
  ['Our story', 'story'],
];

export default function Header({ cartCount, onCart, onAccount, user, onLogout, onSearch }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch?.(searchText);
    setSearchOpen(false);
  };

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <a className="brand" href="#home" aria-label="HIVE and CO home">
          <img src="/hive-co2/assets/icons/logo-hive.png" alt="HIVE & CO" />
        </a>
        <button
          className="mobile-toggle icon-button"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {links.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <button
            className="icon-button search-link"
            onClick={() => {
              setSearchOpen((value) => !value);
              setTimeout(() => {
                document.getElementById('header-product-search')?.focus();
              }, 0);
            }}
            aria-label="Search"
          >
            <Search size={18} />
          </button>
          <button
            className="icon-button bag-button"
            onClick={onCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
          >
            <ShoppingBag size={19} />
            <span className="cart-count">{cartCount}</span>
          </button>
          {user ? (
            <div className="nav-account">
              <button
                className="button button-dark button-small"
                onClick={onAccount}
              >
                <LayoutDashboard size={16} />
                <span>My Hive</span>
              </button>
              <button
                className="icon-button"
                onClick={onLogout}
                aria-label="Log out"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button
              className="icon-button"
              onClick={onAccount}
              aria-label="Account"
            >
              <UserRound size={18} />
            </button>
          )}
        </div>
      </div>
      {searchOpen && (
        <form className="header-search-panel" onSubmit={handleSubmit}>
          <label htmlFor="header-product-search">SEARCH</label>
          <div>
            <input
              id="header-product-search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search THE HIVE GALLERY..."
            />
            <button className="button button-dark" type="submit">
              Search
            </button>
          </div>
        </form>
      )}
    </header>
  );
}
