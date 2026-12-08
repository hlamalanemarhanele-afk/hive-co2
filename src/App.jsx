import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Heart, Leaf, Sparkles, Plus, Minus, X,
  ShoppingBag, UserRound, CheckCircle2, Gavel, Recycle, ChevronRight,
  Menu, LogOut, Package, UserCircle, Camera, ChevronLeft, ChevronRight as NextIcon
} from 'lucide-react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Notice from './components/Notice.jsx';
import { products, auctions } from './data/catalog.js';
const base = '/hive-co2/';
const DEMO_USER = {
  id: 'hive-demo-001',
  name: 'Hlamalane Marhanele',
  email: 'demo@hiveandco.co.za',
  points: 240,
  impact: '4.2 kg',
  projects: 3,
  donations: 2
};
const STORAGE = {
  user: 'hive-demo-user',
  cart: 'hive-demo-cart',
  donations: 'hive-demo-donations',
  orders: 'hive-demo-orders',
  preferences: 'hive-demo-preferences'
};
const readStore = (key, fallback) => {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
};
const money = value => `R${Number(value).toLocaleString('en-ZA')}`;

function ProductCard({ product, onAdd, onView }) {
  return <article className="product-card">
    <button className="product-image" onClick={() => onView(product)} aria-label={`View ${product.name}`}>
      <img src={product.image} alt={product.name}/>
      <span className="product-tag">{product.tag}</span>
      <span className="quick-view">Quick view <ArrowUpRight size={15}/></span>
    </button>
    <div className="product-info">
      <div><p className="muted small">{product.category} · {product.creator}</p><h3>{product.name}</h3></div>
      <strong>{money(product.price)}</strong>
    </div>
    <button className="text-action" onClick={() => onAdd(product)}>Add to bag <Plus size={16}/></button>
  </article>;
}
function Modal({ children, onClose, wide = false }) {
  return <div className="modal-backdrop" onMouseDown={onClose}>
    <section className={`modal ${wide ? 'modal-wide' : ''}`} onMouseDown={event => event.stopPropagation()}>
      <button className="modal-close icon-button" onClick={onClose} aria-label="Close dialog"><X/></button>
      {children}
    </section>
  </div>;
}
function AccountDashboard({ user, donations, orders, preferences, onLogout, onClose }) {
  return <div className="dashboard">
    <div className="modal-kicker">MY HIVE · MEMBER DASHBOARD</div>
    <div className="dashboard-heading"><div><h2>Welcome back,<br/><em>{user.name.split(' ')[0]}.</em></h2><p className="muted">Your HIVE activity, all in one place.</p></div><div className="account-avatar">{user.name.split(' ').map(part => part[0]).slice(0,2).join('')}</div></div>
    <div className="dashboard-stats">
      <div><strong>{user.points ?? 240}</strong><span>HIVE points</span></div>
      <div><strong>{user.impact ?? '4.2 kg'}</strong><span>Textile waste saved</span></div>
      <div><strong>{donations.length}</strong><span>Your demo donations</span></div>
    </div>
    <div className="dashboard-columns">
      <section className="dashboard-panel"><div className="panel-heading"><h3>Your donations</h3><span>{donations.length} records</span></div>
        {donations.length ? donations.map(item => <article className="activity-row" key={item.id}><div className="activity-icon"><Leaf size={18}/></div><div><strong>{item.garment}</strong><span>{item.date} · {item.condition}</span></div><badge className="status-pill">{item.status}</badge></article>) : <p className="empty-state compact">You haven't added a donation yet. Give a garment a second life to see it here.</p>}
      </section>
      <section className="dashboard-panel"><div className="panel-heading"><h3>Order history</h3><span>{orders.length} orders</span></div>
        {orders.length ? orders.map(order => <article className="activity-row" key={order.id}><div className="activity-icon"><Package size={18}/></div><div><strong>Order {order.id}</strong><span>{order.date} · {order.items} item(s)</span></div><strong>{money(order.total)}</strong></article>) : <p className="empty-state compact">Your orders will appear here after you complete a demo checkout.</p>}
      </section>
    </div>
    {preferences && <section className="dashboard-panel preference-summary"><div className="panel-heading"><h3>Your style profile</h3><button className="text-action" onClick={() => { /* preferences can be revisited from this demo panel */ }}>Personalised</button></div><p>{[...(preferences.styles || []), ...(preferences.interests || [])].join(' · ') || 'You skipped personalisation. You can explore and update your style choices later.'}</p></section>}
    <Notice title="Demo account">Your profile, donations, cart and sample orders are saved in this browser only. This is not production authentication or secure server storage.</Notice>
    <div className="dashboard-actions"><button className="button button-dark" onClick={onClose}>Continue exploring</button><button className="button button-outline" onClick={onLogout}><LogOut size={16}/> Log out</button></div>
  </div>;
}

export default function App() {
  const [cart, setCart] = useState(() => readStore(STORAGE.cart, []));
  const [user, setUser] = useState(() => readStore(STORAGE.user, null));
  const [donations, setDonations] = useState(() => readStore(STORAGE.donations, []));
  const [orders, setOrders] = useState(() => readStore(STORAGE.orders, []));
  const [preferences, setPreferences] = useState(() => readStore(STORAGE.preferences, null));
  const [pendingAction, setPendingAction] = useState(null);
  const [onboardingStep, setOnboardingStep] = useState(0);
  const [styleChoices, setStyleChoices] = useState([]);
  const [interestChoices, setInterestChoices] = useState([]);
  const [modal, setModal] = useState(null);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [toast, setToast] = useState('');
  const [bid, setBid] = useState(550);
  const [tryOnIndex, setTryOnIndex] = useState(0);
  const [authMode, setAuthMode] = useState('login');
  const [authError, setAuthError] = useState('');
  const [checkoutDetails, setCheckoutDetails] = useState({ name: '', email: '', address: '' });
  const [checkoutStep, setCheckoutStep] = useState('delivery');
  //const [donationForm, setDonationForm] = useState({ garment: 'Jacket / outerwear', condition: 'Good', story: '', handover: 'Drop off at Hive Studio' });
  const [donationForm, setDonationForm] = useState({
  garment: 'Jacket / outerwear',
  condition: 'Good',
  story: '',
  handover: ''
});

  useEffect(() => { localStorage.setItem(STORAGE.cart, JSON.stringify(cart)); }, [cart]);
  useEffect(() => { user ? localStorage.setItem(STORAGE.user, JSON.stringify(user)) : localStorage.removeItem(STORAGE.user); }, [user]);
  useEffect(() => { localStorage.setItem(STORAGE.donations, JSON.stringify(donations)); }, [donations]);
  useEffect(() => { localStorage.setItem(STORAGE.orders, JSON.stringify(orders)); }, [orders]);
  useEffect(() => { preferences ? localStorage.setItem(STORAGE.preferences, JSON.stringify(preferences)) : localStorage.removeItem(STORAGE.preferences); }, [preferences]);

  const cartCount = cart.reduce((count, item) => count + item.qty, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const categories = ['All', 'Denim', 'Outerwear', 'Artist editions', 'Everyday'];
  const shown = useMemo(() => products.filter(product =>
    (filter === 'All' || product.category.toLowerCase() === filter.toLowerCase()) &&
    `${product.name} ${product.creator} ${product.category}`.toLowerCase().includes(query.toLowerCase())
  ), [filter, query]);
  const notify = message => { setToast(message); window.setTimeout(() => setToast(''), 2600); };
  const addToCart = product => {
    setCart(current => current.some(item => item.id === product.id)
      ? current.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
      : [...current, { ...product, qty: 1 }]);
    notify(`${product.name} added to your bag`);
  };
  const requireAccount = action => {
    if (user) { action(); return; }
    setPendingAction(() => action);
    setAuthMode('login');
    setAuthError('');
    setModal('account');
  };
  const add = product => requireAccount(() => { addToCart(product); setModal('cart'); });
  const resumePendingAction = () => {
    const action = pendingAction;
    setPendingAction(null);
    if (action) action();
  };
  const finishOnboarding = skip => {
    const saved = skip ? { styles: [], interests: [], skipped: true, completedAt: new Date().toISOString() }
      : { styles: styleChoices, interests: interestChoices, skipped: false, completedAt: new Date().toISOString() };
    setPreferences(saved);
    setModal('dashboard');
    notify(skip ? 'You can personalise My Hive later' : 'Your HIVE preferences have been saved');
    resumePendingAction();
  };
  const updateQty = (id, delta) => setCart(current => current.map(item =>
    item.id === id ? { ...item, qty: Math.max(0, item.qty + delta) } : item
  ).filter(item => item.qty > 0));
  const openAccount = () => { setAuthError(''); setModal(user ? 'dashboard' : 'account'); };
  const logout = () => { setUser(null); setModal(null); notify('You have logged out of the demo account'); };
  const submitLogin = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') || '').trim().toLowerCase();
    const password = String(data.get('password') || '');
    if (email !== DEMO_USER.email || password.length < 1) {
      setAuthError(`For this seeded demo, use ${DEMO_USER.email} and enter any non-empty password.`);
      return;
    }
    setUser(DEMO_USER); if (!preferences) { setOnboardingStep(0); setModal('onboarding'); } else { setModal('dashboard'); resumePendingAction(); } notify('Welcome back to HIVE & CO');
  };
  const submitRegistration = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim().toLowerCase();
    const password = String(data.get('password') || '');
    const confirm = String(data.get('confirmPassword') || '');
    if (password.length < 6) { setAuthError('For this demo, use a password with at least 6 characters.'); return; }
    if (password !== confirm) { setAuthError('Your passwords do not match.'); return; }
    const created = { id: `demo-${Date.now()}`, name, email, points: 0, impact: '0 kg', projects: 0, donations: 0 };
    setUser(created); setOnboardingStep(0); setModal('onboarding'); notify('Your local demo profile has been created');
  };
  const submitDonation = event => {
  event.preventDefault();

  const form = new FormData(event.currentTarget);

  const item = {
    id: `DON-${Date.now().toString().slice(-6)}`,
    donorName: String(form.get('name') || '').trim(),
    donorEmail: String(form.get('email') || '').trim(),
    garment: donationForm.garment,
    condition: donationForm.condition,
    story: donationForm.story,
    handover: donationForm.handover,
    date: new Date().toLocaleDateString('en-ZA'),
    status: 'Awaiting review'
  };

  setDonations(current => [item, ...current]);

  if (user) {
    setUser(current => ({
      ...current,
      donations: (current.donations || 0) + 1
    }));
  }

  setDonationForm({
    garment: 'Jacket / outerwear',
    condition: 'Good',
    story: '',
    handover: ''
  });

  event.currentTarget.reset();
  setModal('donation-success');
};
  const submitDemoOrder = event => {
    event.preventDefault();
    const order = { id: `HIVE-${Date.now().toString().slice(-6)}`, date: new Date().toLocaleDateString('en-ZA'), items: cartCount, total };
    setOrders(current => [order, ...current]);
    setCart([]);
    setModal('order-success');
  };
  const carouselImages = [
    { src: `${base}assets/images/try-on-preview.png`, alt: 'Model wearing a colourful reworked outfit', caption: 'A new look, another life' },
    { src: `${base}assets/images/hero-model-01.png`, alt: 'Model wearing a reimagined green jacket', caption: 'Reworked with intention' },
    { src: `${base}assets/images/hero-model-02.png`, alt: 'Model wearing a second-life fashion look', caption: 'Made to be worn again' },
    { src: `${base}assets/images/donate-green-jacket.png`, alt: 'A reimagined green garment', caption: 'Discover the possibilities' }
  ];
  const changeSlide = direction => setTryOnIndex(index => (index + direction + carouselImages.length) % carouselImages.length);

  return <div id="home">
    <Header cartCount={cartCount} onCart={() => setModal('cart')} onAccount={openAccount} user={user} onLogout={logout} onSearch={value => { setQuery(value); document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' }); }}/>
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-mark"><Leaf size={15}/></span> THE SECOND LIFE MOVEMENT <span className="eyebrow-location">MELVILLE · JOHANNESBURG</span></div>
          <h1>Clothing deserves<br/><em>another story.</em></h1>
          <p className="hero-description">A more circular future, powered by creativity and driven by community. Discover reimagined pieces, support local artistry and give your wardrobe a new perspective.</p>
          <div className="hero-actions"><a className="button button-lime" href="#gallery">Explore the gallery <ArrowRight size={17}/></a><a className="under-link" href="#donate">Give a piece a second life <ArrowUpRight size={15}/></a></div>
          <div className="hero-proof"><div className="proof-icon"><Leaf size={19}/></div><div><strong>Wear the change.</strong><span>Every piece has a story worth continuing.</span></div></div>
        </div>
        <div className="hero-art">
          <div className="hero-image hero-image-one"><img src={`${base}assets/images/hero-model-01.png`} alt="Model wearing a circular fashion look" /></div>
<div className="hero-image hero-image-two"><img src={`${base}assets/images/hero-model-02.png`} alt="Second model wearing a reimagined outfit" /></div>
          <div className="hero-stamp"><span>GIVE · CREATE · COLLECT · </span><strong>HIVE<br/>& CO.</strong></div>
          <div className="hero-caption">01 / A NEW KIND OF WARDROBE</div>
        </div>
      </section>

      <section className="ticker" aria-label="HIVE values"><div className="ticker-track"><span>SECOND LIFE <i>✳</i> LOCAL ARTISTRY <i>✳</i> CIRCULAR FASHION <i>✳</i> COMMUNITY FIRST <i>✳</i></span><span aria-hidden="true">SECOND LIFE <i>✳</i> LOCAL ARTISTRY <i>✳</i> CIRCULAR FASHION <i>✳</i> COMMUNITY FIRST <i>✳</i></span></div></section>

      <section className="intro-section section-pad" id="story">
        <div className="section-kicker">01 / WHY HIVE EXISTS</div>
        <div className="intro-grid"><h2>Less waste.<br/><em>More wonder.</em></h2><div><p className="lead">We believe clothing shouldn't end its story in a landfill. HIVE brings together people who donate, create and collect — turning overlooked textiles into pieces with renewed purpose.</p><a className="under-link" href="#donate">Discover the circular loop <ArrowUpRight size={15}/></a></div></div>
        <div className="value-grid"><div className="value-card"><span>01</span><Recycle/><h3>Give</h3><p>Pass on pre-loved pieces and materials that deserve another chance.</p></div><div className="value-card"><span>02</span><Sparkles/><h3>Create</h3><p>Local artists and makers transform textiles into one-of-a-kind pieces.</p></div><div className="value-card"><span>03</span><Heart/><h3>Collect</h3><p>Find something meaningful, made with care and a story behind it.</p></div></div>
      </section>

      <section className="gallery-section section-pad" id="gallery">
        <div className="section-kicker">02 / THE HIVE GALLERY <span>CURATED SECOND-LIFE PIECES</span></div>
        <div className="section-heading-row"><div><h2>Find your <em>next favourite.</em></h2><p className="muted">One-of-one pieces, reworked with intention.</p><p className="gallery-member-note">Explore freely. Log in to save pieces to your HIVE bag and make them yours.</p></div><a className="under-link" href="#gallery">Explore all pieces <ArrowUpRight size={15}/></a></div>
        <div className="gallery-controls"><div className="filter-list">{categories.map(category => <button key={category} className={filter === category ? 'filter-chip selected' : 'filter-chip'} onClick={() => setFilter(category)}>{category}</button>)}</div><input className="search-input" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search pieces..." aria-label="Search products"/></div>
        <div className="product-grid">{shown.map(product => <ProductCard key={product.id} product={product} onAdd={add} onView={setModal}/>)}</div>
        {!shown.length && <p className="empty-state">No pieces match that search. Try another category or search term.</p>}
      </section>

      <section className="passport-section">
        <div className="passport-visual"><img src={`${base}/assets/images/product-denim-shorts.png`} alt="Upcycled denim shorts" /></div>
        <div className="passport-copy"><div className="section-kicker">03 / BEYOND THE LABEL</div><h2>Know the story<br/>behind <em>the stitch.</em></h2><p className="lead">A Digital Passport is a garment's story card — its origin, maker, materials and the impact of keeping it in circulation.</p><div className="passport-facts"><div><span>ORIGIN</span><strong>Hive Studio, Melville</strong></div><div><span>CRAFT</span><strong>Hand-finished & reimagined</strong></div><div><span>IMPACT</span><strong>Textiles given another life</strong></div></div><Notice title="Digital Passport preview">Live provenance records and verified impact data will connect to the HIVE backend.</Notice></div>
      </section>

      <section className="donate-section section-pad" id="donate">
        <div className="donate-image"><img src={`${base}/assets/images/donate-green-jacket.png`} alt="Green jacket ready to be donated" /><span className="image-note">YOUR WARDROBE<br />CAN MAKE A DIFFERENCE</span></div>
        <div className="donate-copy"><div className="section-kicker">04 / CLOSE THE LOOP</div><h2>Give it a second <em>life.</em></h2><p className="lead">That jacket at the back of your wardrobe could become someone's next creative opportunity. Tell us a little about your garment.</p>
          <form className="donation-form" onSubmit={submitDonation}>

            
           <label>
        Your name
          <input
             name="name"
             required
              defaultValue={user?.name || ''}
           placeholder="e.g. Hlamalane Marhanele"
         />
         </label>

      <label>
       Email address
       <input
         name="email"
        type="email"
         required
          defaultValue={user?.email || ''}
          placeholder="you@example.com"
     />
       </label>
            <div className="form-two"><label>Garment type<select value={donationForm.garment} onChange={event => setDonationForm(current => ({ ...current, garment: event.target.value }))}><option>Jacket / outerwear</option><option>Denim</option><option>Top / knitwear</option><option>Other</option></select></label><label>Condition<select value={donationForm.condition} onChange={event => setDonationForm(current => ({ ...current, condition: event.target.value }))}><option>Good</option><option>New</option><option>Needs repair</option></select></label></div>
            <label>Tell us its story<textarea rows="3" value={donationForm.story} onChange={event => setDonationForm(current => ({ ...current, story: event.target.value }))} placeholder="A little about the garment..."/></label>

            <label>
         Handover preference
         <select
            required
            value={donationForm.handover}
           onChange={event => setDonationForm(current => ({
            ...current,
         handover: event.target.value
          }))}
          >
          <option value="" disabled>Choose a collection point</option>
        <option value="Drop off at Hive Studio">Drop off at Hive Studio</option>
        <option value="Arrange collection (demo)">Arrange collection (demo)</option>
        </select>
         </label>
            <button className="button button-lime" type="submit">Submit demo donation <ArrowRight size={16}/></button>
            <p className="form-footnote">Demo only · Your donation is saved in this browser and shown in My Hive.</p>
          </form>
        </div>
      </section>

      <section className="auction-section section-pad" id="auctions">
        <div className="section-kicker">05 / THE HIVE AUCTION <span>RARE FINDS · ONE-OFF CREATIONS</span></div>
        <div className="section-heading-row"><div><h2>Good things are<br/><em>worth a bid.</em></h2><p className="muted">Discover special pieces from the HIVE community.</p></div><span className="auction-count"><Gavel/> COMMUNITY AUCTIONS</span></div>
        <div className="auction-grid">{auctions.map(auction => <article className="auction-card" key={auction.id}><div className="auction-image"><img src={auction.image} alt={auction.name}/><span>DEMO AUCTION</span></div><div className="auction-details"><p className="muted small">THE MELVILLE ARCHIVES</p><h3>{auction.name}</h3><div className="auction-meta"><div><span>CURRENT BID</span><strong>{money(auction.bid)}</strong></div><div><span>BIDS</span><strong>{auction.bids}</strong></div></div><button className="button button-dark" onClick={() => requireAccount(() => { setBid(auction.bid + 50); setModal({ type: 'bid', auction }); })}>View auction <ArrowRight size={16}/></button></div></article>)}</div>
        <Notice title="Auction functionality is a preview">Live bidding requires backend validation, a trusted server clock, transactional bid updates and user authentication.</Notice>
      </section>

      <section className="tryon-section">
        <div className="tryon-art">
          <img key={carouselImages[tryOnIndex].src} src={carouselImages[tryOnIndex].src} alt={carouselImages[tryOnIndex].alt}/>
          <button className="carousel-control carousel-prev" onClick={() => changeSlide(-1)} aria-label="Previous try-on preview"><ChevronLeft/></button>
          <button className="carousel-control carousel-next" onClick={() => changeSlide(1)} aria-label="Next try-on preview"><NextIcon/></button>
          <div className="tryon-orbit">TRY · STYLE · REIMAGINE</div>
          <div className="tryon-caption">{String(tryOnIndex + 1).padStart(2, '0')} / {carouselImages.length} · {carouselImages[tryOnIndex].caption}</div>
        </div>
        <div className="tryon-copy"><div className="section-kicker">06 / A LITTLE MAGIC</div><h2>See it on you.<br/><em>Before it's yours.</em></h2><p className="lead">Explore the future of finding your fit. HIVE's planned AI Try-On experience will let you preview selected pieces on a chosen model.</p><button className="button button-lime" onClick={() => setModal('ai')}>Explore AI Try-On <Sparkles size={16}/></button><p className="form-footnote">AI provider integration required · Preview only</p></div>
      </section>

      <section className="community-section section-pad"><div className="community-card"><div><div className="section-kicker">07 / JOIN THE MOVEMENT</div><h2>Your style.<br/><em>Your impact.</em></h2><p>Be part of a community giving clothing a second life.</p></div><div className="community-actions"><button className="button button-lime" onClick={openAccount}>{user ? 'My Hive dashboard' : 'Enter the Hive'} <ArrowRight size={16}/></button><a className="under-link light-link" href="#donate">Donate a garment <ArrowUpRight size={15}/></a></div><div className="community-mark">HIVE<br/>& CO.</div></div></section>
    </main>
    <Footer/>
    {toast && <div className="toast" role="status">{toast}</div>}
    {modal && <Modal onClose={() => setModal(null)} wide={modal === 'dashboard'}>
      {modal === 'cart' && <><div className="modal-kicker">YOUR SELECTION</div><h2>Your <em>bag.</em></h2>{!cart.length ? <><p className="muted">Your bag is waiting for something special.</p><a className="button button-lime" href="#gallery" onClick={() => setModal(null)}>Explore the gallery <ArrowRight size={16}/></a></> : <>{cart.map(item => <div className="cart-row" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-row-info"><strong>{item.name}</strong><span>{money(item.price)}</span><div className="qty-control"><button onClick={() => updateQty(item.id, -1)} aria-label="Decrease quantity"><Minus size={13}/></button>{item.qty}<button onClick={() => updateQty(item.id, 1)} aria-label="Increase quantity"><Plus size={13}/></button></div></div><strong>{money(item.price * item.qty)}</strong></div>)}<div className="cart-total"><span>Demo total</span><strong>{money(total)}</strong></div><button className="button button-dark full-width" onClick={() => { setCheckoutStep('delivery'); setModal('checkout'); }}>Continue to checkout <ArrowRight size={16}/></button></>}</>}
      {modal === 'checkout' && <><div className="modal-kicker">CHECKOUT PREVIEW · {checkoutStep === 'delivery' ? '1 OF 2' : '2 OF 2'}</div><h2>{checkoutStep === 'delivery' ? <>Almost <em>yours.</em></> : <>Complete your <em>order.</em></>}</h2>{checkoutStep === 'delivery' ? <><p className="muted">First, tell us where your order should go.</p><form className="modal-form" onSubmit={event => { event.preventDefault(); setCheckoutStep('payment'); }}><label>Full name<input required value={checkoutDetails.name} onChange={event => setCheckoutDetails(current => ({ ...current, name: event.target.value }))} placeholder="Full name"/></label><label>Email address<input required type="email" value={checkoutDetails.email} onChange={event => setCheckoutDetails(current => ({ ...current, email: event.target.value }))} placeholder="Email address"/></label><label>Delivery address<input required value={checkoutDetails.address} onChange={event => setCheckoutDetails(current => ({ ...current, address: event.target.value }))} placeholder="Street address"/></label><div className="cart-total"><span>Order total</span><strong>{money(total)}</strong></div><button className="button button-lime full-width" type="submit">Continue to payment <ArrowRight size={16}/></button></form></> : <div className="modal-form"><p className="muted">Delivery for {checkoutDetails.name} · {checkoutDetails.address}</p><div className="cart-total"><span>Order total</span><strong>{money(total)}</strong></div><div className="payment-method"><strong>Card payment</strong><p>Visa · Mastercard · Secure online payment</p><label>Card number<input disabled placeholder="Available after payment gateway setup"/></label><div className="form-two"><label>Expiry date<input disabled placeholder="MM / YY"/></label><label>CVV<input disabled placeholder="•••"/></label></div></div><Notice title="Payment gateway configuration required">A payment provider such as PayFast must be connected by the backend team. Card details are intentionally disabled and this demo does not collect payment credentials.</Notice><button className="button button-disabled full-width" disabled>Pay {money(total)} · Gateway not configured</button><button className="button button-outline full-width" onClick={() => setCheckoutStep('delivery')}>Back to delivery details</button><button className="text-action" onClick={submitDemoOrder}>Create sample order without payment</button></div>}</>}
      {modal === 'order-success' && <div className="success-view"><CheckCircle2 size={42}/><div className="modal-kicker">DEMO ORDER CREATED</div><h2>Your order is <em>recorded.</em></h2><p className="lead">Your sample order has been added to My Hive. No payment was processed.</p><button className="button button-dark" onClick={() => setModal(user ? 'dashboard' : 'account')}>View My Hive <ArrowRight size={16}/></button></div>}
      {modal === 'account' && <><div className="modal-kicker">WELCOME TO THE COMMUNITY</div><h2>{authMode === 'login' ? <>Enter the <em>Hive.</em></> : <>Join the <em>Hive.</em></>}</h2><div className="auth-tabs"><button className={authMode === 'login' ? 'active' : ''} onClick={() => { setAuthMode('login'); setAuthError(''); }}>Log in</button><button className={authMode === 'register' ? 'active' : ''} onClick={() => { setAuthMode('register'); setAuthError(''); }}>Create account</button></div>{authMode === 'login' ? <form className="modal-form" onSubmit={submitLogin}><label>Email address<input name="email" type="email" required placeholder="Enter your email address"/></label><label>Password<input name="password" type="password" required placeholder="Enter any demo password"/></label><button className="button button-dark full-width" type="submit">Log in to My Hive <ArrowRight size={16}/></button><p className="form-footnote">Demo account: demo@hiveandco.co.za · enter any non-empty password.</p></form> : <form className="modal-form" onSubmit={submitRegistration}><label>Full name<input name="name" required placeholder="Your full name"/></label><label>Email address<input name="email" type="email" required placeholder="you@example.com"/></label><label>Password<input name="password" type="password" minLength="6" required placeholder="At least 6 characters"/></label><label>Confirm password<input name="confirmPassword" type="password" minLength="6" required placeholder="Repeat your password"/></label><button className="button button-dark full-width" type="submit">Create demo account <ArrowRight size={16}/></button><p className="form-footnote">This creates a local demonstration profile only. It is not a secure production account.</p></form>}{authError && <p className="auth-error" role="alert">{authError}</p>}<Notice title="Demo authentication">Accounts are stored only in this browser. Production authentication, password hashing, email verification and server-side sessions still need to be implemented.</Notice></>}
      {modal === 'onboarding' && user && <div className="onboarding">
        <div className="modal-kicker">MAKE YOUR HIVE YOURS · STEP {onboardingStep + 1} OF 3</div>
        {onboardingStep === 0 && <><h2>Personalise your <em>Hive experience.</em></h2><p className="lead">Tell us what you love so HIVE can make your discoveries feel more like you.</p><div className="onboarding-actions"><button className="button button-dark" onClick={() => setOnboardingStep(1)}>Get started <ArrowRight size={16}/></button><button className="under-link" onClick={() => finishOnboarding(true)}>Skip for now</button></div></>}
        {onboardingStep === 1 && <><h2>What is your <em>style?</em></h2><p className="muted">Choose as many as you like.</p><div className="choice-grid">{['Bold Minimalism','Boho Flair','Urban Chic','Minimalist Zen','Retro Pop','Modern Elegance','Rustic Charm','Urban Minimalism'].map(item => <button key={item} type="button" className={styleChoices.includes(item) ? 'choice-chip chosen' : 'choice-chip'} onClick={() => setStyleChoices(old => old.includes(item) ? old.filter(x => x !== item) : [...old,item])}>{item}</button>)}</div><div className="onboarding-actions"><button className="button button-outline" onClick={() => setOnboardingStep(0)}>Back</button><button className="button button-dark" onClick={() => setOnboardingStep(2)}>Next <ArrowRight size={16}/></button></div></>}
        {onboardingStep === 2 && <><h2>What catches your <em>eye?</em></h2><p className="muted">Choose categories and the styles you enjoy.</p><p className="choice-label">CATEGORIES</p><div className="choice-grid">{['Accessories','Outerwear','Gifts','Denim','Activewear','Babywear'].map(item => <button key={item} type="button" className={interestChoices.includes(item) ? 'choice-chip chosen' : 'choice-chip'} onClick={() => setInterestChoices(old => old.includes(item) ? old.filter(x => x !== item) : [...old,item])}>{item}</button>)}</div><p className="choice-label">STYLE PREFERENCES</p><div className="choice-grid">{['Unique','Vintage','Edgy','Boho','Formal'].map(item => <button key={item} type="button" className={interestChoices.includes(item) ? 'choice-chip chosen' : 'choice-chip'} onClick={() => setInterestChoices(old => old.includes(item) ? old.filter(x => x !== item) : [...old,item])}>{item}</button>)}</div><div className="onboarding-actions"><button className="button button-outline" onClick={() => setOnboardingStep(1)}>Back</button><button className="button button-dark" onClick={() => finishOnboarding(false)}>Save my preferences <ArrowRight size={16}/></button></div></>}
      </div>}
      {modal === 'dashboard' && user && <AccountDashboard user={user} donations={donations} orders={orders} preferences={preferences} onLogout={logout} onClose={() => setModal(null)}/>}
       {modal === 'donation-success' && (
      <div className="success-view">
        <CheckCircle2 size={42}/>
         <div className="modal-kicker">DONATION PLEDGE RECEIVED</div>
          <h2>Thank you for <em>giving.</em></h2>
       <p className="lead">
           Your donation details have been captured successfully.
         Thank you for helping give clothing a second life.
        </p>

       <Notice title="Backend configuration required">
        This is currently a frontend demonstration. A backend and
        database must still be implemented to securely store donor
        details, manage collection points and track each donation
        throughout its journey. No physical collection has been arranged yet.
        </Notice>

        <button className="button button-dark"
         onClick={() => setModal(user ? 'dashboard' : null)}>
         {user ? 'View My Hive' : 'Back to HIVE'}
          <ArrowRight size={16}/>
         </button>
       </div>
     )}
      {modal === 'ai' && <><div className="modal-kicker">VIRTUAL TRY-ON</div><h2>Imagine the <em>possibilities.</em></h2><img className="modal-feature-image" src={carouselImages[tryOnIndex].src} alt={carouselImages[tryOnIndex].alt}/><p className="lead">Choose a garment and preview how it could look on a selected model.</p><Notice title="AI provider configuration required">Connect a suitable commercial virtual try-on provider, configure credentials securely on the backend, and establish image consent, retention and privacy rules.</Notice><button className="button button-disabled full-width" disabled>Try-On is not configured</button></>}
      {modal?.type === 'bid' && <><div className="modal-kicker">THE MELVILLE ARCHIVES AUCTION</div><h2>Make a <em>bid.</em></h2><img className="modal-feature-image" src={modal.auction.image} alt={modal.auction.name}/><h3>{modal.auction.name}</h3><p className="muted">Current demo bid: {money(modal.auction.bid)}</p><div className="bid-options">{[50,100,250].map(increment => <button key={increment} className="filter-chip" onClick={() => setBid(modal.auction.bid + increment)}>+R{increment}</button>)}</div><div className="bid-value">Your demo bid <strong>{money(bid)}</strong></div><Notice title="Live bidding is not connected">This is a bid preview only. The future backend must validate and record bids securely.</Notice><button className="button button-disabled full-width" disabled>Live bidding requires backend configuration</button></>}
      {modal?.image && <><div className="modal-kicker">GARMENT DETAILS</div><img className="modal-feature-image" src={modal.image} alt={modal.name}/><h2>{modal.name}</h2><p className="muted">{modal.creator} · {modal.impact}</p><strong className="modal-price">{money(modal.price)}</strong><button className="button button-dark full-width" onClick={() => { add(modal); }}>Buy now <ShoppingBag size={16}/></button><Notice title="Digital Passport preview">Verified provenance and maker records will be provided by the future HIVE backend.</Notice></>}
    </Modal>}
  </div>;
}
