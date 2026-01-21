import styled from "styled-components";
import Input from "./UI/Input";
import Button from "./UI/Button";
import { useState } from "react";

export default function ExpenseForm({ onClose, onSubmit }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    if (!title.trim() && !amount && !date) {
      alert("Заполните все поля");
      return;
    }

    const expenseData = {
      title: title.trim(),
      amount: +amount,
      date: new Date(date),
      id: crypto.randomUUID(),
    };

    onSubmit(expenseData);

    setTitle("");
    setAmount("");
    setDate("");
  };

  return (
    <StyledForm onSubmit={submitHandler}>
      <StyledRow>
        <StyledField>
          <StyledLabel htmlFor="title">Заголовок</StyledLabel>
          <Input
            id="title"
            type="text"
            placeholder="Напишите название расхода"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </StyledField>

        <StyledField>
          <StyledLabel htmlFor="amount">Количество</StyledLabel>
          <Input
            id="amount"
            type="number"
            placeholder="Введите сколько вы потратили"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </StyledField>
      </StyledRow>

      <StyledField>
        <StyledLabel htmlFor="date">Датировать</StyledLabel>
        <Input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </StyledField>

      <StyledActions>
        <Button variant="purple" type="button" onClick={onClose}>
          Отмена
        </Button>

        <Button variant="purple" type="submit">
          Добавить расходы
        </Button>
      </StyledActions>
    </StyledForm>
  );
}

const StyledForm = styled.form`
  background-color: #ad9be9;
  padding: 24px;
  border-radius: 12px;
  width: 780px;
`;

const StyledRow = styled.div`
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
`;

const StyledField = styled.div`
  flex: 1;
`;

const StyledLabel = styled.label`
  margin-bottom: 20px;
  font-weight: bold;
`;

const StyledActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 20px;
`;
