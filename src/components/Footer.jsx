export default function Footer() {
  return (
    <footer className="px-6 md:px-16 py-8 border-t border-line flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-xs text-parchment/40">
      <span>© {new Date().getFullYear()} Binaha Mary Jojy — end of file.</span>
      <span>Designed & built as a decrypted case dossier.</span>
    </footer>
  );
}
