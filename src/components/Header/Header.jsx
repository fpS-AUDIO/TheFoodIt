import styles from "./Header.module.css";
import { useEffect, useRef } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { HiOutlineCog, HiOutlineMenu, HiOutlineX } from "react-icons/hi";

import { closeMenu, toggleMenu } from "../../store/slices/navigationSlice";
import Logo from "../Logo/Logo";
import t from "../../i18n";

const links = [
  { to: "/foodcost", text: t.nav.foodCost },
  { to: "/beverage-cost", text: t.nav.beverageCost },
  { to: "/preventivi", text: t.nav.quotes },
  { to: "/tagli-di-carne", text: t.nav.meatCuts },
  { to: "/recipescaler", text: t.nav.scaler },
  { to: "/about", text: t.nav.about },
];

function Header() {
  const isOpen = useSelector((store) => store.navigation.isMenuOpened);
  const dispatch = useDispatch();
  const headerRef = useRef(null);
  const buttonRef = useRef(null);

  const handleClose = () => dispatch(closeMenu());

  // the open menu closes with Esc or by touching the rest of the page
  useEffect(() => {
    if (!isOpen) return;

    function handleKey(e) {
      if (e.key !== "Escape") return;
      dispatch(closeMenu());
      buttonRef.current?.focus();
    }
    function handlePointer(e) {
      if (!headerRef.current?.contains(e.target)) dispatch(closeMenu());
    }

    document.addEventListener("keydown", handleKey);
    document.addEventListener("pointerdown", handlePointer);
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.removeEventListener("pointerdown", handlePointer);
    };
  }, [isOpen, dispatch]);

  return (
    <header className={styles.header} ref={headerRef}>
      <div className={styles.inner}>
        <Logo onClick={handleClose} />

        <button
          type="button"
          ref={buttonRef}
          className={styles.menuButton}
          aria-expanded={isOpen}
          aria-controls="main-menu"
          aria-label={isOpen ? t.nav.close : t.nav.open}
          onClick={() => dispatch(toggleMenu())}
        >
          {isOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>

        <nav
          id="main-menu"
          aria-label={t.nav.label}
          className={`${styles.nav} ${isOpen ? styles.open : ""}`}
        >
          <ul>
            {links.map(({ to, text }) => (
              <li key={to}>
                <NavLink to={to} onClick={handleClose}>
                  {text}
                </NavLink>
              </li>
            ))}
            <li>
              <NavLink
                to="/settings"
                onClick={handleClose}
                className={styles.settings}
                title={t.nav.settings}
              >
                <HiOutlineCog aria-hidden="true" />
                <span>{t.nav.settings}</span>
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
