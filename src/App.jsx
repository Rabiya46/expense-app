import styled from "styled-components";
import "./App.css";
import AddProduct from "./components/AddProduct";

export default function App() {
  return (
    <StyledApp>
      <AddProduct />
    </StyledApp>
  );
}

const StyledApp = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;
