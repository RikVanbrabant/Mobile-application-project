import { StyledButton } from './StyledButton';

interface ReportActionsProps {
  /** Redder of the report's town or admin. */
  canClose: boolean;
  /** Admin only (abuse). */
  canDelete: boolean;
  onFound: () => void;
  onDelete: () => void;
}

/** "Kind gevonden" and "Melding verwijderen" on screen 5, only for the users who may use them. */
export function ReportActions({ canClose, canDelete, onFound, onDelete }: ReportActionsProps) {
  return (
    <>
      {canClose && (
        <StyledButton
          label="Kind gevonden"
          variant="primary"
          size="lg"
          onPress={onFound}
          testID="report-found-button"
        />
      )}
      {canDelete && (
        <StyledButton label="Melding verwijderen" variant="ghost" onPress={onDelete} testID="report-delete-button" />
      )}
    </>
  );
}
