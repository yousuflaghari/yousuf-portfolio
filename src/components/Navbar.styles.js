import styled from "styled-components";

export const Nav = styled.nav`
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

export const Logo = styled.span`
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

export const MenuContainer = styled.div`
  display: ${({ menu }) => (menu ? "block" : "none")};
  margin-top: 20px;

  @media (min-width: 768px) {
    display: block;
    margin-top: 0;
  }
`;

export const MenuList = styled.ul`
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

export const MenuItem = styled.li`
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

export const RightSection = styled.div`
  display: flex;
  align-items: center;
`;

export const ThemeButton = styled.button`
  background: transparent;
  border: none;
  color: white;
  font-size: 22px;
  cursor: pointer;
  margin-right: 20px;
`;

export const MenuIcon = styled.div`
  display: block;
  cursor: pointer;

  @media (min-width: 768px) {
    display: none;
  }
`;
