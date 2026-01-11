import Link from 'next/link';
import css from './page.module.css'

export default function Home() {
  return (
    <>
      <main className={css.heroBlock}>
        <h1 className={css.title}>Campers of your dreams</h1>
        <p className={css.content}>You can find everything you want in our catalog</p>
        <Link className={css.link} href="/catalog">View Now</Link>
      </main>
    </>
  )
}