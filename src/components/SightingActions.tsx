import { useColors } from '../theme/useColors';
import type { SightingKind } from '../types/Sighting';
import { Text } from './primitives/Text';
import { SightingForm } from './SightingForm';
import { StyledButton } from './StyledButton';

interface SightingActionsProps {
  /** Lifeguards and admins also get "Kind is bij onze redderspost". */
  isRescuer: boolean;
  openForm: SightingKind | undefined;
  thanks: string | undefined;
  isSending: boolean;
  sendError: string | undefined;
  onOpenForm: (kind: SightingKind) => void;
  onSubmit: (kind: SightingKind, text: string) => void;
  onCancel: () => void;
}

/** The reaction buttons of screen 5, or the one open reaction form, and the thank-you text after sending. */
export function SightingActions({
  isRescuer,
  openForm,
  thanks,
  isSending,
  sendError,
  onOpenForm,
  onSubmit,
  onCancel,
}: SightingActionsProps) {
  const colors = useColors();

  if (openForm === 'seen') {
    return (
      <SightingForm
        key="seen"
        label="Waar en wanneer heb je het kind gezien?"
        placeholder="bv. Net aan de waterlijn bij strandbar Zeezicht"
        multiline
        emptyError="Beschrijf waar en wanneer je het kind zag."
        isSending={isSending}
        sendError={sendError}
        onSubmit={(text) => onSubmit('seen', text)}
        onCancel={onCancel}
        inputTestID="sighting-message-input"
        submitTestID="sighting-send-button"
      />
    );
  }

  if (openForm === 'at_post') {
    return (
      <SightingForm
        key="at_post"
        label="Welke post?"
        placeholder="bv. Redderspost 4, Sint-Idesbald"
        emptyError="Vul de naam van je post in."
        isSending={isSending}
        sendError={sendError}
        onSubmit={(text) => onSubmit('at_post', text)}
        onCancel={onCancel}
        inputTestID="sighting-post-input"
        submitTestID="sighting-send-button"
      />
    );
  }

  return (
    <>
      {thanks !== undefined && <Text weight="medium" color={colors.sea}>{thanks}</Text>}
      <StyledButton
        label="Ik heb dit kind gezien"
        variant="alert"
        size="lg"
        onPress={() => onOpenForm('seen')}
        testID="sighting-seen-button"
      />
      {isRescuer && (
        <StyledButton
          label="Kind is bij onze redderspost"
          variant="secondary"
          size="lg"
          onPress={() => onOpenForm('at_post')}
          testID="sighting-at-post-button"
        />
      )}
    </>
  );
}
