import './style.css';
import './mihrab.css';
import { Amiri } from 'next/font/google';
const amiri = Amiri({ weight: '400', subsets: ['arabic'], variable: '--font-arabic', display: 'swap' });
export const metadata={title:'As-Salamin islamilainen keskus | Vantaa',description:'Rukousajat, perjantaisaarnat ja yhteisön tapahtumat As-Salamin islamilaisessa keskuksessa Vantaan Myyrmäessä.',robots:{index:false,follow:false}};
export default function Layout({children}){return <html lang="fi" className={amiri.variable}><body>{children}</body></html>}

