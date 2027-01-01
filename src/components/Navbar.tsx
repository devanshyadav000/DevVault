interface NavbarProps {
  onAdd: () => void;
}

function Navbar({ onAdd }: NavbarProps) {
  return (
    <nav className="flex justify-between items-center px-8 py-4 border-b border-zinc-800">
      <h1 className="text-2xl font-bold">DevVault - Branch</h1>

      <button
        onClick={onAdd}
        className="bg-violet-600 px-4 py-2 rounded-lg cursor-pointer"
      >
        + Add Resource
      </button>
    </nav>
  );
}

export default Navbar;
