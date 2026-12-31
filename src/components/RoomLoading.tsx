import Link from "next/link";

export default function RoomLoading({room, title, href}: {room:string; title:string; href:string}) {
  return (
    <main className="your-space" data-notice="waiting">
      <div className="space-wrap">
        <Link href={href} prefetch={false}>← {room}</Link>
        <header>
          <h1><span role="status">{title}</span></h1>
          <div className="waiting-page" aria-hidden="true" />
        </header>
      </div>
    </main>
  );
}
