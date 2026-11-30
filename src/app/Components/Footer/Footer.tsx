import React from 'react';
import Link from 'next/link';

function Footer() {
  return (
    <footer className="bg-[#1e293b00] py-10">
      <hr className="my-6 border-gray-700 lg:my-8" />
      <p className="block text-sm text-center text-gray-400">
        &copy; {new Date().getFullYear()}{' '}
        <Link href="/" className="hover:underline">
          Elshard&trade;
        </Link>
      </p>
    </footer>
  );
}

export default Footer;
