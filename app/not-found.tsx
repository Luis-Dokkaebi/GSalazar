import Link from 'next/link'

export default function NotFound() {
  return (
    <header className="page-head">
      <h1>Esta página no existe</h1>
      <p className="lead">
        <Link href="/">Volver al inicio</Link>
      </p>
    </header>
  )
}
