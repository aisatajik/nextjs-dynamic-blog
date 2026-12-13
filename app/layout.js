import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
export const metadata={title:{default:"Daily Notes | Blog",template:"%s | Daily Notes"},description:"A simple dynamic blog built with Next.js and JSONPlaceholder."};
export default function RootLayout({children}){return <html lang="en"><body><SiteHeader/><main className="main-container">{children}</main><footer className="site-footer"><p>Built with Next.js · Powered by JSONPlaceholder</p></footer></body></html>;}
