import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer-inner">
        <div className="site-footer-brand">
          <strong>HireSphere</strong>
          <p className="muted">
            Find skilled local workers — plumbers, electricians, carpenters and
            more.
          </p>
        </div>
        <div className="site-footer-cols">
          <div>
            <h4>Product</h4>
            <ul>
              <li><a href="/#services">Services</a></li>
              <li><a href="/#how-it-works">How it works</a></li>
              <li><a href="/signup">Become a worker</a></li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li><a href="#">Help center</a></li>
              <li><a href="#">Trust &amp; safety</a></li>
              <li><a href="#">Terms</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="site-footer-bottom">
        <div className="container row-between">
          <span className="muted">
            &copy; {new Date().getFullYear()} HireSphere. All rights reserved.
          </span>
          <span className="muted">Made for local communities.</span>
        </div>
      </div>
    </footer>
  );
}
