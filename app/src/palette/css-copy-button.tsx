import styled from "styled-components";

export const CopyCssButton = styled.button`
  margin-top: 16px;
  width: 100%;
  padding: 14px;
  background: #6750a4;
  color: white;
  border: none;
  border-radius: 50px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;

  &:active {
    transform: scale(0.98);
  }
`;
