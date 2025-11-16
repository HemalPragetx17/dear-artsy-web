import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Metadata } from "next";
import './globals.css';
import { Providers } from './provider';

export const metadata: Metadata = {
    title: "Dear Artsy",
    description: "Dear Artsy",
};

export default async function Layout({ children, params }: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {

    return (
        <html>
            <body>
                <Providers>
                    <main>
                        <Header />
                        {children}
                        <Footer />
                    </main>
                </Providers>
            </body>
        </html>
    );
}
