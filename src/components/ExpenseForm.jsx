import styled from "styled-components";
import Input from "./UI/Input";
import Button from "./UI/Button";

const ExpenseForm = ({ onClose }) => {
  return (
    <StyledForm>
      <StyledRow>
        <StyledField>
          <StyledLabel htmlFor="title">Заголовок</StyledLabel>

          <Input
            type="text"
            placeholder="Напишите название расхода"
            id="title"
          />
        </StyledField>

        <StyledField>
          <StyledLabel htmlFor="amount">Количество</StyledLabel>

          <Input
            type="number"
            placeholder="Введите сколько вы потратили"
            id="amount"
          />
        </StyledField>
      </StyledRow>

      <StyledField>
        <StyledLabel htmlFor="date">Датировать</StyledLabel>

        <Input type="date" id="date" />
      </StyledField>

      <StyledActions>
        <Button variant="purple" type="button" onClick={onClose}>
          Отмена
        </Button>

        <Button variant="purple" type="button">
          Добавить расходы
        </Button>
      </StyledActions>
    </StyledForm>
  );
};

export default ExpenseForm;

const StyledForm = styled.form`
  background-color: #ad9be9;
  padding: 24px;
  border-radius: 12px;
  width: 748px;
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
