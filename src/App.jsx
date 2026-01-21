import styled from "styled-components";
import { useState } from "react";
import Button from "./components/UI/Button";
import ExpenseForm from "./components/ExpenseForm";
import ExpensesList from "./components/ExpensesList";

export default function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [expenses, setExpenses] = useState([]);

  const handleIsVisibleForm = () => setIsVisible((prev) => !prev);

  const handleAddExpense = (expenseData) => {
    setExpenses((prev) => [...prev, expenseData]);
  };

  return (
    <StyledApp>
      {!isVisible && (
        <Button variant={"purple"} onClick={handleIsVisibleForm}>
          Добавить расходы
        </Button>
      )}

      {isVisible && (
        <ExpenseForm
          onClose={handleIsVisibleForm}
          onSubmit={handleAddExpense}
        />
      )}

      <ExpensesList expenses={expenses} />
    </StyledApp>
  );
}

const StyledApp = styled.div`
  width: 100%;
  margin-top: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;
