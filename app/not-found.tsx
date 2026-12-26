import Link from "next/link";
import Footer from "@/components/Footer";
import Nav from "@/components/Nav";

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="content" tabIndex={-1} className="page not-found">
        <h1>Page not found</h1>
        <p>This page doesn&apos;t exist or has moved. <Link href="/">Go to the home page</Link></p>
      </main>
      <Footer />
    </>
  );
}
