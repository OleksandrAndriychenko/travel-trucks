import Link from 'next/link';
import css from './Header.module.css';
import Image from "next/image";

const Header = () => {
    return (
        <header className={css.header}>
            <Link href="/" className={css.logo}>
                <Image src="/logo.svg" alt="TravelTrucks" width={136} height={15} />
            </Link>
            <nav className={css.navLinks}>
                <Link className={css.link} href="/">Home</Link>
                <Link className={css.link} href="/catalog">Catalog</Link>
            </nav>
        </header>
    )
}

export default Header