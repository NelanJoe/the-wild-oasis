import { css } from "@emotion/react";
import styled from "@emotion/styled";

const StyledSelect = styled.select<{ type: "white" | "grey" }>(
  ({ type = "white" }) => css`
    font-size: 1.4rem;
    padding: 0.8rem 1.2rem;
    border: 1px solid
      ${type === "white" ? "var(--color-grey-300)" : "var(--color-grey-500)"};
    border-radius: var(--border-radius-sm);
    background-color: var(--color-grey-0);
    font-weight: 500;
    box-shadow: var(--shadow-sm);
  `
);
