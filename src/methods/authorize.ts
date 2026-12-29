/* eslint-disable no-console */
/**
 * Hide most of an email address or phone number. This text ends up in logs that
 * people share, but the user has to see which of their addresses got the code.
 */
function maskId(id: string): string {
  const at = id.lastIndexOf('@')
  return at > 0
    ? `${id[0]}*****${id.slice(at)}`
    : `*****${id.slice(-2)}`
}

/**
 * Request a code be sent to phone or email
 *
 * @returns {boolean} true if code was sent
 */
export default async function authorize(this: any): Promise<boolean> {
  const { idType, augustId } = this.config

  const res = await this.post(`/validation/${idType}`, { value: augustId })

  if (!res) {
    return false
  }

  console.log(`Check ${maskId(String(augustId))} for your validation code`)
  return true
}
