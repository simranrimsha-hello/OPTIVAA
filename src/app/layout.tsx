import '../styles/globals.css';
import React from 'react';
import Header from '../components/Header';

type Props = {
    children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
    return (
        <html lang="en">
            <head />
            <body>
                <div className="container">
                  <Header />
                  <main>{children}</main>
                </div>
            </body>
        </html>
    );
}