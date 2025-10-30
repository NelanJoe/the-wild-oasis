import { css } from "@emotion/react";
import styled from "@emotion/styled";

const Heading = styled.h1(
  ({ as }: { as: "h1" | "h2" | "h3" }) => css`
    font-size: ${as === "h1" ? "3rem" : as === "h2" ? "2.4rem" : "2rem"};
    font-weight: ${as === "h1" ? 600 : as === "h2" ? 600 : 400};
    line-height: 1.4;
  `
);

export default Heading;
