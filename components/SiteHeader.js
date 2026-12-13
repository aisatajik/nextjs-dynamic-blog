import Link from "next/link";
export default function SiteHeader(){return <header className="site-header"><div className="header-inner"><Link className="brand" href="/" aria-label="Daily Notes homepage">daily<span>notes.</span></Link><p className="header-caption">Ideas worth sharing</p></div></header>;}
