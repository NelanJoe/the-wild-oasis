import { css } from "@emotion/react";
import styled from "@emotion/styled";

const Row = styled.div<{ type?: "horizontal" | "vertical" }>(
  ({ type = "vertical" }) => css`
    display: flex;

    ${type === "horizontal" &&
    css`
      justify-content: space-between;
      align-items: center;
    `}

    ${type === "vertical" &&
    css`
      flex-direction: column;
      gap: 1.6rem;
    `}
  `
);

export default Row;
