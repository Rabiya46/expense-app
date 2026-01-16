import styled from "styled-components";
export default function ExpenseItem({ date, title, amount }) {
  const formattedDate = {
    month: date.toLocaleString("ru-RU", { month: "long" }),
    year: date.getFullYear(),
    date: date.getDate(),
  };

  return (
    <StyledItem>
      <StyledDateBox>
        <StyledMonth>{formattedDate.month}</StyledMonth>
        <StyledYear>{formattedDate.year}</StyledYear>
        <StyledDay>{formattedDate.date}</StyledDay>
      </StyledDateBox>

      <StyledTitle>{title}</StyledTitle>

      <StyledAmount>${amount}</StyledAmount>
    </StyledItem>
  );
}

const StyledItem = styled.div`
  display: flex;
  align-items: center;
  background-color: #4b4b4b;
  border-radius: 14px;
  color: white;
  padding: 16px 20px;
  gap: 20px;

  width: 748px;
  margin: 20px 0;
`;

const StyledDateBox = styled.div`
  background-color: #2a2a2a;
  border-radius: 10px;
  border: 2px solid white;
  width: 84px;
  height: 80px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const StyledMonth = styled.p`
  font-size: 12px;
  opacity: 0.8;
`;

const StyledYear = styled.p`
  font-size: 12px;
  opacity: 0.8;
`;

const StyledDay = styled.p`
  font-size: 20px;
  font-weight: 700;
`;

const StyledTitle = styled.p`
  flex: 1;
  font-size: 18px;
`;

const StyledAmount = styled.p`
  background-color: #40005d;
  padding: 10px 18px;
  border: 1px solid white;
  border-radius: 10px;
  font-weight: 600;
`;
