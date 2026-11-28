type PendingActivationToken = {
  cardCode: string;
  token: string;
};

let pendingActivationToken: PendingActivationToken | null = null;

export function setPendingActivationToken(
  cardCode: string,
  token: string
) {
  pendingActivationToken = {
    cardCode: cardCode.trim().toUpperCase(),
    token: token.trim(),
  };
}

export function getPendingActivationToken(
  cardCode: string
): string | null {
  if (!pendingActivationToken) {
    return null;
  }

  const cleanCardCode = cardCode.trim().toUpperCase();

  if (pendingActivationToken.cardCode !== cleanCardCode) {
    return null;
  }

  return pendingActivationToken.token;
}

export function clearPendingActivationToken(
  cardCode?: string
) {
  if (
    cardCode &&
    pendingActivationToken?.cardCode !== cardCode.trim().toUpperCase()
  ) {
    return;
  }

  pendingActivationToken = null;
}
