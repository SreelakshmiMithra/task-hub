export default function Footer() {
  return (
    <footer className="w-full text-center py-4 bg-gray-100 text-gray-700 mt-auto">
      &copy; {new Date().getFullYear()} TaskHub Todos. All rights reserved.
    </footer>
  );
}
