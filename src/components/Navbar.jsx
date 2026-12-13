function Navbar() {
  return (
    <nav>
        <a href="#home" className="text-1g font-bold tracking-wider text-amber-400">ALDRIAN.</a>
      <div className="flex gap-6 text-sm text-stone-300">
        <a href="#home">01</a>
        <a href="#about">02</a>
        <a href="#projects">03</a>
        <a href="#experience">04</a>
        <a href="#skills">05</a>
        <a href="#contact">06</a>
      </div>
    </nav>
  );
}

export default Navbar;