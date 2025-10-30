import styled from "@emotion/styled";
import Heading from "./Heading";
import Button from "./Button";

const SConfirmDelete = styled.div`
  width: 40rem;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;

  & p {
    color: var(--color-grey-500);
    margin-bottom: 1.2rem;
  }

  & div {
    display: flex;
    justify-content: flex-end;
    gap: 1.2rem;
  }
`;

export default function ConfirmDelete({
  resource,
  onConfirm,
  disabled,
  closeModal,
}: {
  resource: string;
  onConfirm: () => void;
  disabled: boolean;
  closeModal: () => void;
}) {
  const handleConfirmClick = () => {};

  return (
    <SConfirmDelete>
      <Heading as="h3">Delete {resource}</Heading>
      <p>
        Are you sure you want to delete this {resource} permanently? This action
        cannot be undone.
      </p>

      <div>
        <Button variant="secondary" onClick={closeModal}>
          Cancel
        </Button>
        <Button
          variant="danger"
          onClick={handleConfirmClick}
          disabled={disabled}
        >
          Delete
        </Button>
      </div>
    </SConfirmDelete>
  );
}
