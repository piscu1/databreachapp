import Link from 'next/link';

const NavbarJos = () => {
  return (
    <footer className="fixed bottom-0 w-full bg-gray-100 dark:bg-[#1e1e1e] border-t border-gray-300 dark:border-gray-700 shadow-inner z-50">
      <div className="max-w-screen-xl mx-auto px-4 py-2 flex justify-center space-x-6 text-sm text-gray-700 dark:text-gray-300">
        <Link href="/termeni" className="hover:underline">
          Termeni și condiții
        </Link>
        <span>|</span>
        <Link href="/contact" className="hover:underline">
          Contact
        </Link>
      </div>
    </footer>
  );
};

export default NavbarJos;
