import { RiCloseLine, RiMenu2Line } from "@remixicon/react";
import { useEffect, useState } from "react";
import { FaSun, FaMoon } from "react-icons/fa";
import styled from "styled-components";

const Navbar = () => {
  const [menu, openMenu] = useState(false);
  const [showMenu, setShowMenu] = useState(true);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  useEffect(() => {
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(theme);
  }, [theme]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);

    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(newTheme);
  };

  return (
    <Nav>
      <Logo>Muhammad Yousaf</Logo>

      <MenuContainer menu={menu}>
        <MenuList>
          <a href="#Home">
            <MenuItem>Home</MenuItem>
          </a>

          <a href="#About">
            <MenuItem>About</MenuItem>
          </a>

          <a href="#Skills">
            <MenuItem>Skills</MenuItem>
          </a>

          <a href="#Projects">
            <MenuItem>Projects</MenuItem>
          </a>

          <a href="#Experience">
            <MenuItem>Experience</MenuItem>
          </a>

          <a href="#Certifications">
            <MenuItem>Certifications</MenuItem>
          </a>

          <a href="#Contact">
            <MenuItem>Contact</MenuItem>
          </a>
        </MenuList>
      </MenuContainer>

      <RightSection>
        <ThemeButton onClick={toggleTheme}>
          {theme === "dark" ? <FaMoon /> : <FaSun color="#465697" />}
        </ThemeButton>

        {showMenu ? (
          <MenuIcon
            as={RiMenu2Line}
            size={30}
            onClick={() => {
              openMenu(true);
              setShowMenu(false);
            }}
          />
        ) : (
          <MenuIcon
            as={RiCloseLine}
            size={30}
            onClick={() => {
              openMenu(false);
              setShowMenu(true);
            }}
          />
        )}
      </RightSection>
    </Nav>
  );
};

export default Navbar;

const Nav = styled.nav`
  position: fixed;
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  padding: 24px 40px;
  color: white;
  z-index: 1000;

  @media (min-width: 768px) {
    padding: 24px 80px;
    background: rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(12px);
  }
`;

const Logo = styled.span`
  font-size: 24px;
  font-weight: bold;
  color: #465697;
  border-top: 2px solid #465697;
  transition: 0.3s;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
    border-color: #465697;
  }
`;

const MenuContainer = styled.div`
  display: ${({ menu }) => (menu ? "block" : "none")};
  margin-top: 20px;

  @media (min-width: 768px) {
    display: block;
    margin-top: 0;
  }
`;

const MenuList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  list-style: none;

  @media (min-width: 768px) {
    flex-direction: row;
    gap: 30px;
  }

  a {
    text-decoration: none;
  }
`;

const MenuItem = styled.li`
  background: #465697;
  color: white;
  padding: 8px 12px;
  border-radius: 6px;
  transition: 0.3s;
  cursor: pointer;

  &:hover {
    transform: scale(1.08);
    color: #ddd;
  }

  @media (min-width: 768px) {
    background: transparent;
    padding: 0;
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
`;

const ThemeButton = styled.button`
  background: transparent;
  border: none;
  color: white;
  font-size: 22px;
  cursor: pointer;
  margin-right: 20px;
`;

const MenuIcon = styled.div`
  display: block;
  cursor: pointer;

  @media (min-width: 768px) {
    display: none;
  }
`;
