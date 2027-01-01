import {notFound} from 'next/navigation';
import {readingBooks} from '@/lib/study-reading';
import ReadingBookplate from '@/components/ReadingBookplate';
import BookReader from '@/components/BookReader';
import '../reading-room.css';
import '../folio.css';
import {publicPageMetadata} from '@/lib/public-metadata';
export function generateStaticParams(){return readingBooks.map(book=>({id:book.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}){const {id}=await params;const book=readingBooks.find(b=>b.id===id);return book?publicPageMetadata('/study/reading/'+id,`${book.title} by ${book.author} | dAI Reading Room`,`${book.note} Explore the public-domain text in the dAI Reading Room, with private reading progress and notes stored in your browser.`):{title:'Book not found'};}
export default async function ReaderPage({params}:{params:Promise<{id:string}>}){const {id}=await params;const book=readingBooks.find(b=>b.id===id);if(!book)notFound();return <BookReader key={book.id} book={book} engraving={<ReadingBookplate id={book.id}/>}/>;}
