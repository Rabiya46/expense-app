import styled, { css } from "styled-components";

const Input = ({ type, placeholder, value, error, onChange, ...rest }) => (
  <StyledInput
    type={type}
    placeholder={placeholder}
    value={value}
    error={error}
    onChange={onChange}
    {...rest}
  />
);

export default Input;

const StyledInput = styled.input`
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid #d0d0d0;
  width: 100%;

  &::placeholder {
    color: #9e9e9e;
  }

  &:hover {
    border-color: #9c1fd6;
  }

  &:focus {
    border-color: #000000;
  }

  ${({ error }) =>
    error &&
    css`
      border-color: red;
    `}
`;
