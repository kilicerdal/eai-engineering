const sensitiveQueryParameters = /^(?:code|code_verifier|token|access_token|refresh_token|id_token|api[_-]?key|client_secret|authorization|auth|state|session(?:_id)?|sid|nonce)$/i;

/** Keep redirect destinations useful for link review without persisting credentials or one-time tokens. */
export function sanitizeAuditUrl(value) {
  try {
    const url = new URL(value);
    for (const key of [...url.searchParams.keys()]) {
      if (sensitiveQueryParameters.test(key)) url.searchParams.delete(key);
    }
    return url.toString();
  } catch {
    return value;
  }
}
