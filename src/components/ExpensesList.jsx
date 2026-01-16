import styled from "styled-components";
import ExpenseItem from "./ExpenseItem";

export default function ExpensesList({ expenses }) {
  if (!expenses || expenses.length === 0) {
    return (
      <StyledExpensesList>
        <EmptyText>Расходов пока нет</EmptyText>
      </StyledExpensesList>
    );
  }

  return (
    <StyledExpensesList>
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          title={expense.title}
          amount={expense.amount}
          date={expense.date}
        />
      ))}
    </StyledExpensesList>
  );
}

const StyledExpensesList = styled.div`
  background-color: #1f1f1f;
  margin: 20px 0;
  padding: 28px 16px;
  border-radius: 12px;
  width: 780px;
`;

const EmptyText = styled.p`
  color: #ccc;
  text-align: center;
`;
