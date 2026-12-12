import type { Metadata } from "next";
import { Urbanist, Playfair_Display, DM_Mono } from "next/font/google";
import "@/public/assets/css/vendors/bootstrap.min.css";
import "@/public/assets/css/vendors/swiper-bundle.min.css";
import "@/public/assets/css/vendors/carouselTicker.css";
import "@/public/assets/css/vendors/magnific-popup.css";
import "@/public/assets/fonts/remixicon/remixicon.css";
import "@/public/assets/css/main.css";

const urbanist = Urbanist({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--urbanist",
    display: "swap",
});
const playfair_display = Playfair_Display({
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--playpair",
    display: "swap",
});
const dmMono = DM_Mono({
    weight: ["300", "400", "500"],
    subsets: ["latin"],
    variable: "--dmMono",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Muhammad Fahad Ashraf — Senior Software Engineer & Backend Architect",
    description:
        "Portfolio of Muhammad Fahad Ashraf — Senior Software Engineer & Technical Lead with nearly 6 years of experience in .NET 8, Clean Architecture, MS SQL Server optimization, and Enterprise REST/SOAP API integrations.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-bs-theme="dark" className="zelio">
            <body className={`${urbanist.variable} ${playfair_display.variable} ${dmMono.variable}`}>{children}</body>
        </html>
    );
}