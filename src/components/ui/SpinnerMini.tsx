import styled from "@emotion/styled";
import { keyframes } from "@emotion/react";
import { Loader } from "emotion-icons/feather";

const rotate = keyframes`
  to {
    transform: rotate(1turn)
  }
`;

const SpinnerMini = styled(Loader)`
  width: 2.4rem;
  height: 2.4rem;
  animation: ${rotate} 1.5s infinite linear;
`;

export default SpinnerMini;
