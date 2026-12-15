import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[80vh] place-items-center text-center">
      <div>
        <p className="text-gradient text-[8rem] leading-none font-semibold tracking-tighter">404</p>
        <p className="lead mt-4">This page took a different data path.</p>
        <Link href="/" className="btn-primary mt-8">Back home</Link>
      </div>
    </section>
  )
}
