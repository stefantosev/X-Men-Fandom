import "./Footer.css";

export default function Footer() {
  return (
    <footer>
      <div className="footer-container">
        
        <div className="footer-logo">
          <a
            href="https://www.marvel.com/comics/discover/1/x-men"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/f/fc/X-Men-logo-comics.png"
              alt="X-Men Logo"
            />
          </a>
        </div>

        <div className="footer-text">
          <p>
            Discover your favorite X-Men characters, explore their powers, and
            dive into the rich universe of Marvel's mutant heroes. Your gateway
            to the world of extraordinary abilities.
          </p>
        </div>
      </div>
    </footer>
  );
}
