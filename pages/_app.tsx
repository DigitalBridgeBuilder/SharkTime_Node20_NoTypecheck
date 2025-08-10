import type { AppProps } from "next/app";
import "../styles/globals.css";
export default function App({Component,pageProps}:AppProps){return <><div className="header"><h1>SharkTime</h1></div><div className="container"><Component {...pageProps}/></div><div className="nav"><a href="/today">Today</a><a href="/calendar">Calendar</a><a href="/spots">Spots</a><a href="/gear">Gear</a><a href="/status">Status</a></div></>}
