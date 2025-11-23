import { Link } from "react-router";
import { useSelector } from 'react-redux';
import { selectCartCount } from '../../store/slices/cartSlice';
import { useLanguage } from "../../context/LanguageContext";

const NavBar = () => {
  const cartCount = useSelector(selectCartCount);
  const { language, toggleLanguage } = useLanguage();

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary w-100 p-3">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          Products App
        </Link>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
          <div className="navbar-nav align-items-center gap-3">
            <Link className="nav-link" aria-current="page" to="/register">
              Register
            </Link>
            <Link className="nav-link" to="/contact-us">
              Contact Us
            </Link>
            <Link className="nav-link position-relative" to="/cart">
              Cart
              {cartCount > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                  {cartCount}
                  <span className="visually-hidden">unread messages</span>
                </span>
              )}
            </Link>

            <div className="d-flex align-items-center gap-2">
              <select
                className="form-select form-select-sm"
                value={language}
                onChange={() => toggleLanguage()}
                style={{ width: 'auto', cursor: 'pointer' }}
              >
                <option value="en">English</option>
                <option value="ar">Arabic</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
