"use client";
export default function GlobalError({error,reset}){return <section className="message-page" role="alert"><p className="eyebrow">SOMETHING WENT WRONG</p><h1>We couldn't load this page.</h1><p>{error?.message||"An unexpected error occurred."}</p><button className="primary-button" onClick={()=>reset()}>Try again</button></section>;}
