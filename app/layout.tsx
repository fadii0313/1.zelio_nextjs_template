import type { Metadata } from "next";
import { Urbanist, Playfair_Display, DM_Mono } from "next/font/google";
import "@/public/assets/css/vendors/bootstrap.min.css";
import "@/public/assets/css/vendors/swiper-bundle.min.css";
import "@/public/assets/css/vendors/carouselTicker.css";
import "@/public/assets/css/vendors/magnific-popup.css";
import "@/public/assets/fonts/remixicon/remixicon.css";
import "@/public/assets/css/main.css";
import "@/app/global.css";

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
    metadataBase: new URL("https://fahadashraf.dev"),
    title: "Fahad Ashraf — Back-End Engineer (.NET Core, C#, SQL Server, Web API)",
    description:
        "Portfolio of Fahad Ashraf — Back-End Engineer with 5+ years of experience in ASP.NET Core MVC, C#, Web API, SQL Server query optimization, B2B/C2C API integrations, and Google Cloud AI.",
    alternates: {
        canonical: "/",
    },
    openGraph: {
        title: "Fahad Ashraf — Back-End Engineer (.NET Core, C#, SQL Server, Web API)",
        description:
            "5+ years building scalable ASP.NET Core & SQL Server systems — EPADS (PPRA) National E-Procurement Platform, B2B/C2C APIs, and Google Cloud AI.",
        url: "https://fahadashraf.dev",
        siteName: "FahadAshraf.dev",
        type: "website",
        images: [
            {
                url: "/assets/imgs/og-image.png",
                width: 1200,
                height: 630,
                alt: "Fahad Ashraf — Back-End Engineer & .NET Specialist",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Fahad Ashraf — Back-End Engineer (.NET Core, C#, SQL Server)",
        description:
            "5+ years building scalable ASP.NET Core & SQL Server systems — EPADS (PPRA), B2B/C2C APIs, and Google Cloud AI.",
        images: ["/assets/imgs/og-image.png"],
    },
    icons: {
        icon: "/favicon.svg",
    },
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