import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        
        <nav>
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {children}

        <footer>
          <p>&copy; 2024 My Next.js App. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
