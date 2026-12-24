"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Search, GitCompareArrows, Guitar, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { products, money, type Product } from "@/lib/products";
import { GuitarPhoto } from "@/components/guitar-photo";


function read(key:string):string[] { if(typeof window==="undefined") return []; try { return JSON.parse(localStorage.getItem(key)||"[]"); } catch { return []; } }
export default function Storefront() {
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("All");
  const [sort,setSort]=useState("featured"); const [favorites,setFavorites]=useState<string[]>([]);
  const [cart,setCart]=useState<string[]>([]); const [compare,setCompare]=useState<string[]>([]);
  useEffect(()=>{setFavorites(read("gw-favorites"));setCart(read("gw-cart"));setCompare(read("gw-compare"));},[]);
  const save=(key:string,values:string[])=>localStorage.setItem(key,JSON.stringify(values));
  const toggle=(id:string,key:"favorites"|"compare")=>{ const current=key==="favorites"?favorites:compare; const next=current.includes(id)?current.filter(x=>x!==id):[...current,...(key==="compare"&&current.length>=4?[]:[id])]; key==="favorites"?setFavorites(next):setCompare(next);save(key==="favorites"?"gw-favorites":"gw-compare",next); };
  const filtered=useMemo(()=>{let a=products.filter(p=>(category==="All"||p.category===category)&&`${p.brand} ${p.model} ${p.finish} ${p.tags.join(" ")}`.toLowerCase().includes(query.toLowerCase())); if(sort==="low")a.sort((x,y)=>x.price-y.price); if(sort==="high")a.sort((x,y)=>y.price-x.price); return a;},[query,category,sort]);
  const add=(id:string)=>{const next=[...cart,id];setCart(next);save("gw-cart",next);};
  return <main>
    <section className="hero"><div className="hero-copy"><span className="eyebrow">THE ULTIMATE GUITAR EXPERIENCE</span><h1>FIND YOUR<br/><em>PERFECT SOUND.</em></h1><p>Discover iconic instruments. Shape your sound. Build your own guitar universe.</p><div className="hero-actions"><a className="btn primary" href="#catalog">EXPLORE THE CATALOG <ArrowUpRight size={16}/></a><Link className="btn ghost" href="/guitar-lab">ENTER GUITAR LAB</Link></div><div className="hero-note"><span className="live-dot"/> A new world for guitar people</div></div><div className="hero-art"><div className="hero-glow"/><div className="guitar-mark">✳</div><div className="hero-label">BUILT AROUND<br/>YOUR SOUND</div></div></section>
    <section className="ticker"><span>GUITARS</span><b>✳</b><span>GEAR</span><b>✳</b><span>YOUR SOUND</span><b>✳</b><span>GUITAR LAB</span><b>✳</b><span>GUITAR AI</span></section>
    <section className="section" id="catalog"><div className="section-head"><div><span className="eyebrow">CURATED FOR PLAYERS</span><h2>Explore the <em>catalog.</em></h2><p className="muted">A growing collection of instruments. Demo listings are clearly marked.</p></div><div className="stats"><div><strong>{products.length}</strong><small>DEMO MODELS</small></div><div><strong>03</strong><small>CATEGORIES</small></div></div></div>
    <div className="catalog-tools"><label className="searchbox"><Search size={17}/><input aria-label="Search guitars" placeholder="Search brand, model, style..." value={query} onChange={e=>setQuery(e.target.value)}/></label><div className="filters">{["All","Electric","Acoustic","Bass"].map(c=><button key={c} className={category===c?"chip active":"chip"} onClick={()=>setCategory(c)}>{c}</button>)}<select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div></div>
    <div className="product-grid">{filtered.map(p=><ProductCard key={p.id} p={p} favorite={favorites.includes(p.id)} compared={compare.includes(p.id)} onFav={()=>toggle(p.id,"favorites")} onCompare={()=>toggle(p.id,"compare")} onAdd={()=>add(p.id)}/>)}</div>
    {!filtered.length&&<div className="empty">No instruments match this search. Try another model or category.</div>}
    </section>
    <section className="lab-banner"><div><span className="eyebrow">MORE THAN A STORE</span><h2>Enter the<br/><em>GUITAR LAB.</em></h2><p>Design instruments, explore tones and build your dream signal chain.</p><Link className="btn primary" href="/guitar-lab">EXPLORE THE LAB <ArrowUpRight size={16}/></Link></div><div className="lab-orbit"><div className="orbit-ring"/><Guitar size={112} strokeWidth={1}/><span>01 / CREATE</span></div></section>
    <section className="section mini-grid"><Link href="/guitar-lab"><span className="eyebrow">01 — DESIGN</span><h3>Guitar Builder <ArrowUpRight/></h3><p>Start planning your own instrument.</p></Link><Link href="/guitar-lab"><span className="eyebrow">02 — DISCOVER</span><h3>Guitar AI <ArrowUpRight/></h3><p>Architecture ready for an AI-powered gear advisor.</p></Link><Link href="/account"><span className="eyebrow">03 — COLLECT</span><h3>Your account <ArrowUpRight/></h3><p>Personal space for your guitar journey.</p></Link></section>
    <footer><Link className="brand" href="/">GUITAR<span>WORLD</span><i>®</i></Link><span>THE ULTIMATE GUITAR EXPERIENCE</span><span>DEMO FOUNDATION · 2026</span></footer>
    <div className="floating-tools"><Link href="/account" title="Account"><ShoppingBag size={18}/><small>{cart.length}</small></Link><button title="Favorites" onClick={()=>document.getElementById("catalog")?.scrollIntoView({behavior:"smooth"})}><Heart size={18}/><small>{favorites.length}</small></button><button title="Compare" onClick={()=>alert(compare.length?`Compare list: ${compare.length} item(s). Full comparison UI is in the next build stage.`:"Add guitars to compare.")}><GitCompareArrows size={18}/><small>{compare.length}</small></button></div>
  </main>;
}
function ProductCard({p,favorite,compared,onFav,onCompare,onAdd}:{p:Product;favorite:boolean;compared:boolean;onFav:()=>void;onCompare:()=>void;onAdd:()=>void}) {
 return <article className="product-card"><div className="product-visual"><span className="demo-tag">DEMO LISTING</span>
     <Link href={`/product/${p.id}`} style={{ display: "block", width: "100%", height: "100%" }}>
         <GuitarPhoto brand={p.brand} model={p.model} finish={p.finish} category={p.category} />
     </Link>
     <div className="card-actions"><button aria-label="Add to favorites" className={favorite?"selected":""} onClick={onFav}><Heart size={17}/></button><button aria-label="Add to compare" className={compared?"selected":""} onClick={onCompare}><GitCompareArrows size={17}/></button></div></div><div className="product-info"><div className="product-brand">{p.brand}</div><Link href={`/product/${p.id}`} className="product-name">{p.model}</Link><div className="product-meta">{p.category} <span>·</span> {p.finish}</div><div className="product-bottom"><strong>{money(p.price)}</strong><button className="add-btn" onClick={onAdd}>ADD <ShoppingBag size={14}/></button></div></div></article>;
}
