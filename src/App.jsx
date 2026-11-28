import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, ShoppingBag, Menu, X, Headphones, Zap, Mic2, Camera, Smartphone, Truck, ShieldCheck, Sparkles, Plus, Minus } from 'lucide-react';

const categories = ['All Products','Audio','Charging','Creator Gear','Lighting','Stands','Car & Bike'];
const products = [
  {id:1,name:'Wireless Earbuds',cat:'Audio',tag:'FEATURED',desc:'Everyday wireless listening',price:'Ask for price',icon:Headphones},
  {id:2,name:'Fast Charging Adapter',cat:'Charging',tag:'DAILY ESSENTIAL',desc:'Power up compatible devices',price:'Ask for price',icon:Zap},
  {id:3,name:'Wireless Microphone',cat:'Creator Gear',tag:'CREATOR PICK',desc:'Clear sound for content creation',price:'Ask for price',icon:Mic2},
  {id:4,name:'Mobile Tripod',cat:'Stands',tag:'CONTENT GEAR',desc:'Stable support for photos and video',price:'Ask for price',icon:Camera},
  {id:5,name:'RGB Ring Light',cat:'Lighting',tag:'STUDIO LIGHT',desc:'Light up your setup',price:'Ask for price',icon:Sparkles},
  {id:6,name:'Car Mobile Holder',cat:'Car & Bike',tag:'SMART PICK',desc:'A secure everyday travel companion',price:'Ask for price',icon:Smartphone}
];

export default function App(){
  const [category,setCategory]=useState('All Products');
  const [query,setQuery]=useState('');
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [mobileMenu,setMobileMenu]=useState(false);
  const shown=useMemo(()=>products.filter(p=>(category==='All Products'||p.cat===category)&&p.name.toLowerCase().includes(query.toLowerCase())),[category,query]);
  const count=cart.reduce((n,p)=>n+p.qty,0);
  const add=(p)=>setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]});
  const change=(id,d)=>setCart(old=>old.map(p=>p.id===id?{...p,qty:p.qty+d}:p).filter(p=>p.qty>0));
  const whatsapp=()=>{const lines=cart.map(p=>`${p.name} x ${p.qty}`).join('%0A');window.open(`https://wa.me/923008663550?text=Assalam-o-Alaikum%2C%20I%20want%20to%20order%3A%0A${lines}`,'_blank')};
  return <div className="site">
    <div className="topline">FAISALABAD, PAKISTAN <span>SMART ACCESSORIES FOR EVERYDAY LIFE</span></div>
    <header className="header">
      <a className="brand" href="#"><div className="logoWrap">{/* Replace with final brand asset if required */}{/* Logo asset retained from previous KHAS package */}{(window.location.pathname && document.querySelector) ? null : null}<img src="/assets/khas-logo.jpg" onError={e=>{e.currentTarget.style.display='none'}} alt="KHAS Mobiles logo"/><span className="brandFallback">KHAS<span>MOBILES</span></span></div><b>KHAS <em>MOBILES</em></b></a>
      <nav className={mobileMenu?'nav open':'nav'}><a href="#shop">Shop</a><a href="#why">Why KHAS</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
      <div className="headActions"><button className="bag" onClick={()=>setCartOpen(true)}>Bag <span>{count}</span></button><button className="menuBtn" onClick={()=>setMobileMenu(!mobileMenu)}>{mobileMenu?<X/>:<Menu/>}</button></div>
    </header>
    <main>
      <section className="hero">
        <div className="heroGlow"></div><div className="heroCopy"><p className="eyebrow"><i></i> THE KHAS TECH EDIT</p><h1>Smart accessories.<br/><span>Better everyday</span><br/>tech.</h1><p className="heroText">Discover useful mobile accessories and everyday gadgets, carefully selected to make your tech experience better.</p><a className="primary" href="#shop">Explore products <ArrowRight size={17}/></a><div className="heroMeta"><span>CURATED GADGETS</span><span>QUALITY FIRST</span><span>FAISALABAD, PK</span></div></div>
        <div className="heroVisual"><div className="orbit orbitOne"></div><div className="orbit orbitTwo"></div><div className="glassCard"><div className="deviceTop">KHAS / TECH</div><div className="deviceArt"><div className="deviceCircle"><Smartphone size={100} strokeWidth={1.1}/></div><span className="float f1"><Zap/></span><span className="float f2"><Headphones/></span></div><div className="deviceBottom"><small>ACCESSORIES</small><strong>& GADGETS</strong><em>MADE FOR EVERYDAY</em></div></div><div className="sideNote">DESIGNED FOR YOUR DAILY TECH LIFE</div></div>
      </section>
      <section className="trustbar"><div><Truck/><span><b>Nationwide delivery</b><small>Delivery options to be confirmed</small></span></div><div><ShieldCheck/><span><b>Quality-focused picks</b><small>Useful tech, carefully selected</small></span></div><div><Sparkles/><span><b>Friendly support</b><small>Order assistance on WhatsApp</small></span></div></section>
      <section className="shop section" id="shop"><div className="sectionHead"><div><p className="eyebrow dark">THE COLLECTION</p><h2>Find your next <span>favourite.</span></h2></div><p className="sectionNote">Explore our featured accessories. Real product photos and full catalogue will be added as the store takes shape.</p></div>
        <div className="shopTools"><div className="filters">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products"/></label></div>
        <div className="productGrid">{shown.map(p=>{const Icon=p.icon;return <article className="product" key={p.id}><div className="productArt"><span className="tag">{p.tag}</span><div className="productOrb"><Icon size={62} strokeWidth={1.35}/></div><button className="add" onClick={()=>add(p)} aria-label={`Add ${p.name}`}><Plus/></button></div><div className="productInfo"><small>{p.cat.toUpperCase()}</small><h3>{p.name}</h3><p>{p.desc}</p><div className="productFoot"><b>{p.price}</b><span>KHAS PICK</span></div></div></article>})}</div>
      </section>
      <section className="why section" id="why"><div><p className="eyebrow dark">WHY KHAS</p><h2>Useful tech.<br/><span>Thoughtfully picked.</span></h2></div><p>We always try to provide original-quality products at reasonable prices. Our catalogue is being organised to make finding the right accessory simple.</p></section>
      <section className="about section" id="about"><div className="aboutMark">K<span>.</span></div><div><p className="eyebrow">ABOUT KHAS MOBILES</p><h2>Your everyday<br/>tech destination.</h2><p>Mobile accessories and gadgets in Faisalabad, Pakistan.</p></div></section>
      <section className="contact section" id="contact"><div><p className="eyebrow dark">LET'S CONNECT</p><h2>Need help choosing?</h2><p>Talk to KHAS Mobiles for product details and ordering assistance.</p></div><a className="primary" href="https://wa.me/923008663550" target="_blank" rel="noreferrer">Chat on WhatsApp <ArrowRight size={17}/></a></section>
    </main>
    <footer><div className="footerBrand">KHAS <span>MOBILES</span><small>SMART ACCESSORIES FOR EVERYDAY LIFE</small></div><div className="footerDetails"><p>Shop #23, Ground Floor, Haram City Plaza,<br/>Satiana Road, Faisalabad, Pakistan</p><p>WhatsApp: 0300-8663550<br/>www.khasmobiles.com</p></div><small className="copyright">© 2026 KHAS Mobiles. All rights reserved.</small></footer>
    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}><aside className="cart" onClick={e=>e.stopPropagation()}><div className="cartHead"><h2>Your bag <span>({count})</span></h2><button onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length===0?<p className="empty">Your bag is waiting for something useful.</p>:<>{cart.map(p=><div className="cartRow" key={p.id}><div><b>{p.name}</b><small>{p.price}</small></div><div className="qty"><button onClick={()=>change(p.id,-1)}><Minus size={14}/></button>{p.qty}<button onClick={()=>change(p.id,1)}><Plus size={14}/></button></div></div>)}<button className="checkout" onClick={whatsapp}>Continue on WhatsApp <ArrowRight/></button></>}</aside></div>}
  </div>
}
