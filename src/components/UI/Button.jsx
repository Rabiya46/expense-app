import styled, { css } from "styled-components";

export default function Button({
  children,
  disabled,
  onClick,
  variant,
  ...rest
}) {
  return (
    <StyledButton
      disabled={disabled}
      onClick={onClick}
      $variant={variant}
      {...rest}
    >
      {children}
    </StyledButton>
  );
}

const StyledButton = styled.button`
  padding: 16px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;

  ${({ $variant }) =>
    $variant === "purple" &&
    css`
      background-color: #4a026b;
      color: white;

      &:hover {
        background-color: #600a87;
      }

      &:active {
        background-color: #520b73;
      }
    `}

  ${({ $variant }) =>
    $variant === "white" &&
    css`
      background-color: white;
      color: black;
      border: 1px solid #e0e0e0;

      &:hover {
        background-color: #e9e9e9;
      }

      &:active {
        background-color: #eeeeee;
      }
    `}

    ${({ disabled }) =>
    disabled &&
    css`
      background-color: #ccc;
      color: #777;
      cursor: not-allowed;
    `}
`;
