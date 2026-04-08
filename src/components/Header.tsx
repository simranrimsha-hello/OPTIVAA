import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header: React.FC = () => {
    return (
        <header className="header">
            <div className="brand">
                <Image src="/logo.png" alt="OPTIVAA" width={44} height={44} />
                <h1>OPTIVAA</h1>
            </div>
            <nav className="nav">
                <ul>
                    <li><Link href="/">Home</Link></li>
                    <li><Link href="/about">About</Link></li>
                    <li><Link href="/services">Services</Link></li>
                    <li><Link href="/contact">Contact</Link></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;