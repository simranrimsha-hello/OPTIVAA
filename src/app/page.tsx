import React from 'react';
import Image from 'next/image';

export default function Page() {
    return (
        <div>
            <section className="hero">
                <div className="left">
                    <h1>Patient engagement that actually works</h1>
                    <p>Automated reminders, 2‑way messaging and deep PMS integrations to reduce no-shows and grow your practice.</p>
                    <a className="cta" href="/contact">Get started — free trial</a>
                </div>
                <div className="right">
                    <Image src="/hero.jpg" alt="Dental team" width={520} height={360} style={{borderRadius:12}}/>
                </div>
            </section>

            <section style={{marginTop:20}} className="card">
                <h3>Quick overview</h3>
                <p>Book online, send reminders, and sync with Open Dental — all from a single dashboard.</p>
            </section>

            <footer className="footer">© {new Date().getFullYear()} OPTIVAA</footer>
        </div>
    );
}