import "../style/header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">GOA website</div>
      <nav className="nav">
        <a href="#home">home</a>
        <a href="#about">about us</a>
        <a href="#contact">contact us</a>
      </nav>
    </header>
  );
}
