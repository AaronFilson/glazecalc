// What the server tells the person using the app (docs/i18n-plan.md). Each
// message has a stable code, which the app shows in the reader's language,
// and English text, which it shows where it has no translation. A message
// with values (a trial's limit, the kind of record) sends them as params.
//
// The kind of record is a code ('recipe', 'firing'), never English words put
// into a sentence: each message chooses its own words for it (ICU's select),
// so each language words "No recipe" and "No note" its own way.
import { IntlMessageFormat } from 'intl-messageformat';

type Params = Record<string, string | number>;
type Text = string | ((params: Params) => string);

const WAIT = 'Please wait a few minutes and try again.';

/** A kind of record, by the label its routes send (server/routes/records.ts): one, and several. */
const ONE =
  'additive {additive} advice {advice} clay {clay} firing {firing} material {material} note {note} recipe {recipe} trash {trash} other {record}';
/** A sign-in provider (server/lib/oauth.ts), by its id: brand names, kept as they are. */
const PROVIDER = '{provider, select, google {Google} github {GitHub} microsoft {Microsoft} other {the provider}}';
/** A kind of record in a change waiting for approval, by its label. */
const KIND =
  '{kind, select, additive {additive} advice {piece of advice} clay {clay} firing {firing log} material {material} note {notebook entry} recipe {recipe} other {record}}';
const MANY =
  'additive {additives} advice {pieces of advice} clay {clays} firing {firing logs} material {materials} note {notes} recipe {recipes} trash {items in the trash} other {records}';

export const MESSAGES = {
  // Accounts and signing in.
  'email-required': 'Please enter an email',
  'account-exists': 'An account with that email already exists.',
  'sign-in-failed': 'Email or password is incorrect.',
  'signed-in': 'Success in signin',
  'signed-out': 'Signed out',
  'no-token': 'No token yet, so there is no email to find. Goodbye.',
  verified: 'User verified',
  'not-signed-in': 'could not authenticate user',
  // A genuine sign-in for an account that was deleted (server/lib/jwt_auth.ts).
  'account-gone': 'This account no longer exists.',
  'no-user': 'No user with that id',
  'not-allowed': 'Not allowed to change another user',
  'user-updated': 'User updated',
  'user-deleted': 'User deleted',
  'email-in-use': 'That email is already in use',
  'current-password-needed': 'Please enter your current password.',
  'current-password-wrong': 'Your current password is not correct.',
  'password-short': 'Please enter a password 8 characters or longer.',
  'password-long': 'Please enter a password of at most 72 characters (fewer with accented letters or symbols).',
  'password-changed': 'Your password has been changed.',
  'password-reset': 'Your password has been changed. Please sign in with your new password.',
  'reset-unavailable': 'Password reset by email is not available yet.',
  'reset-sent':
    'If an account uses that email, we have sent it a link to reset the password. The link works for {minutes, plural, one {# minute} other {# minutes}}.',
  'signed-out-everywhere': 'You have been signed out on every device.',
  'email-unavailable': 'Email is not available yet, so we cannot send the link.',
  'email-change-sent':
    'We have sent a link to the new address. Your email changes when you open it. The link works for {hours, plural, one {# hour} other {# hours}}.',
  'email-changed': 'Your email has been changed. Please sign in again with the new address.',
  'email-verified': 'Your email is confirmed.',
  'email-link-bad': 'This link is not valid or has expired. Please ask for a new one.',
  'verification-sent':
    'We have sent a new link to your email. The link works for {hours, plural, one {# hour} other {# hours}}.',
  'already-verified': 'Your email is already confirmed.',
  'reset-link-bad': 'This reset link is not valid or has expired. Please ask for a new one.',

  // Two-step sign-in (docs/mfa-plan.md): signing in.
  'second-step': 'This account uses two-step sign-in. Please finish signing in with your second step.',
  'second-step-expired': 'Signing in took too long. Please enter your password again.',
  'second-step-tries': 'Too many wrong codes. Please enter your password again.',
  'second-step-busy': 'Your last try is still being checked. Please wait a moment and try again.',
  'second-step-account-limit':
    'Too many wrong codes from an authenticator app have been entered for this account, so codes are refused for up to {wait, select, hour {an hour} day {a day} other {a week}}. A passkey or a recovery code still works. If you did not enter them, someone knows your password: reset it by email from the sign-in page, which also ends this.',
  'code-needed': 'Please enter the 6-digit code from your authenticator app.',
  'code-wrong':
    "That code is not correct. Please check your authenticator app and try again. If every code is wrong, the phone's clock may be off: set its date and time automatically.",
  'recovery-code-wrong': 'That recovery code is not correct, or it has already been used.',
  'passkey-failed': 'The passkey could not be checked. Please try again, or use another way to sign in.',
  'passkey-unknown': 'This passkey does not belong to any Glazecalc account. It may have been removed.',
  'passkey-after-reset':
    "This account's password was reset, so a passkey does not sign in on its own until you sign in once with the new password and then your passkey. Please enter your email and password first.",

  // Two-step sign-in: setting it up on the account page.
  'mfa-needs-confirmed-email': 'Please confirm your email before turning on two-step sign-in.',
  'factor-needed':
    'Please also confirm it is you with a code from your authenticator app, a passkey or a recovery code.',
  'mfa-start-again': 'That took too long. Please start again.',
  'totp-exists': 'An authenticator app is already set up. Remove it first to set up another.',
  'totp-none': 'No authenticator app is set up.',
  'totp-added': 'Your authenticator app is set up.',
  'totp-removed': 'The authenticator app was removed.',
  'passkey-added': 'The passkey was added.',
  'passkey-renamed': 'The passkey was renamed.',
  'passkey-removed': 'The passkey was removed.',
  'passkey-not-found': 'No passkey with that id.',
  'passkey-name': (p: Params) => 'Please give the passkey a name of 1 to ' + p.most + ' characters.',
  'passkey-limit': (p: Params) =>
    'An account can have up to ' + p.most + ' passkeys. Please remove one before adding another.',
  'recovery-codes-made': 'New recovery codes are ready. The old ones no longer work.',
  'mfa-off': 'Two-step sign-in is off, and your recovery codes no longer work.',
  'mfa-not-on': 'Two-step sign-in is not on, so there are no recovery codes to make. Set up a second step first.',

  // Signing in with Google, GitHub or Microsoft (server/routes/oauth_routes.ts).
  'provider-off': 'That way of signing in is not available.',
  'provider-expired': 'Signing in took too long, or was started in another browser. Please try again.',
  'provider-failed': `Signing in with ${PROVIDER} did not work. Please try again.`,
  'provider-cancelled': `Signing in with ${PROVIDER} was cancelled.`,
  'provider-email-unverified': `Your ${PROVIDER} account has no verified email, so we cannot make an account with it. Please verify your email with ${PROVIDER}, or sign up with an email and password.`,
  'provider-email-missing': `Your ${PROVIDER} account did not give us an email address, so we cannot make an account with it. Please sign up with an email and password, then link ${PROVIDER} on your account page.`,
  'provider-email-in-use': `A Glazecalc account already uses the email from ${PROVIDER}. Please sign in to it the usual way, then link ${PROVIDER} on your account page.`,
  'provider-sign-in-to-link': `A Glazecalc account already uses the email from ${PROVIDER}. Please sign in to it once, the usual way, to link ${PROVIDER} to it.`,
  'provider-other-account': `This account does not have the email from ${PROVIDER}, so ${PROVIDER} was not linked. Please sign in to the account that does.`,
  'provider-verify-first': `Please confirm your email first, with the link we sent you. Then link ${PROVIDER} on your account page.`,
  'provider-linked': `${PROVIDER} is linked. You can now sign in with it.`,
  'provider-linked-elsewhere': `That ${PROVIDER} account is already linked to another Glazecalc account.`,
  'provider-already-linked': `Another ${PROVIDER} account is already linked to this one. Please unlink it first.`,
  'provider-unlinked': `${PROVIDER} is unlinked. You can no longer sign in with it.`,
  'provider-not-linked': `${PROVIDER} is not linked to this account.`,
  'provider-last-method':
    'This is the only way to sign in to this account. Please set a password or link another way first.',
  'provider-reauth-needed':
    'This account has no password, so please confirm it is you by signing in again with Google, GitHub or Microsoft, whichever you linked, then try again within 5 minutes.',

  'provider-reauth-other': `That ${PROVIDER} account is not linked to this Glazecalc account, so it cannot confirm a change here.`,
  'provider-reauth-password': 'This account has a password: please confirm with it instead.',
  'provider-not-fresh': `${PROVIDER} did not ask you to sign in again, so it cannot confirm a change. Please try again.`,
  'provider-reauthed': `You signed in again with ${PROVIDER}. Within 5 minutes, you can confirm one change on this page without a password.`,

  // Trials.
  'trials-full': 'Too many people are trying Glazecalc right now. Please create a free account instead.',
  'trial-failed': 'Could not start a trial just now. Please try again.',
  'not-a-trial': 'This account is not a trial.',
  'account-needed': 'Please create an account first.',
  'trial-limit': `A trial can keep up to {limit} {label, select, ${MANY}}. Create a free account to save more.`,

  // Settings and the materials on hand.
  'nothing-to-change': 'Nothing to change',
  'weightUnit-choices': 'Weights can be in grams (g) or pounds and ounces (lb).',
  'gramPrecision-choices': 'Grams can show to a tenth (single) or in full (full).',
  'theme-choices': 'The theme can follow the device (system), or be light or dark.',
  'palette-choices': (p: Params) => 'Choose one of the palettes: ' + p.palettes + '.',
  'lead-choices': 'Lead can be off (never added or suggested) or on.',
  'region-choices': 'Choose one of the regions in the list.',
  'format-choices': 'Choose one of the number and date formats in the list.',
  'decimalMark-choices':
    'Amounts can be typed with either decimal mark (either), or only a comma (comma) or a point (point).',
  'temperature-choices': 'Temperatures can be in °C (C) or °F (F), or follow the region.',
  'cones-choices':
    'Firing can be to Orton cones (orton), to SK cones (sk) or by temperature alone (temperature), or follow the region.',
  'language-choices': 'Choose one of the languages in the list.',
  'density-choices': 'Choose specific gravity, Baumé or pint weight, or leave it to your region.',
  'englishTerms-choices': 'Choose on or off.',
  'notice-choices': 'Choose shown or hidden.',
  'recipeHelp-choices': 'Choose auto, shown or hidden.',
  'limitSet-choices': 'Choose hesselberth-roy or glazecalc.',
  'currency-choices': 'Choose one of the currencies in the list, or leave it to your region.',
  'calendar-choices':
    'Dates can be shown in the Gregorian calendar (gregory), the Thai Buddhist era (buddhist) or Japanese eras (japanese).',
  'digits-choices':
    "Digits can be shown as usual where you are (auto), as 0–9 (western) or in the language's own digits (native).",
  'shelf-invalid': (p: Params) => 'The shelf is a list of up to ' + p.most + ' materials.',
  'shelf-full': (p: Params) => 'The shelf can hold at most ' + p.most + ' materials. Nothing was changed.',
  'shelf-material-unknown': 'That material is not in your materials or the Glazecalc library.',
  'shelf-nothing-to-undo': 'There is no change to the shelf to undo.',
  'prices-invalid': (p: Params) =>
    'Prices are a list of up to ' + p.most + ' materials, each with a price per kilogram of 0 or more.',

  // Records: recipes, materials, additives, firing logs, notes, advice.
  'missing-information': 'Missing required information',
  'invalid-id': 'Invalid id',
  'record-not-found': `No {label, select, ${ONE}} with that id`,
  'none-saved': `No {label, select, ${ONE}} saved yet`,
  'nothing-to-update': 'Nothing to update',
  'record-updated': `Successfully updated {label, select, ${ONE}}`,
  'record-invalid': `Invalid {label, select, ${ONE}}`,
  'record-too-large': `This {label, select, ${ONE}} is too large to save: {limit, select, bytes {more than {most} KB in all} depth {lists within lists more than {most} deep} items {a list of more than {most} items} chars {a text of more than {most} characters} other {more than a record can hold}}.`,
  'record-deleted': `Successfully deleted {label, select, ${ONE}}`,
  'record-trashed': `Moved the {label, select, ${ONE}} to the Trash. It can be put back for 30 days.`,
  'record-undone': `Went back to the earlier version of the {label, select, ${ONE}}.`,
  'nothing-to-undo': 'There is no earlier version to go back to.',
  'trash-restored': `Put the {label, select, ${ONE}} back.`,
  'trash-restored-already': 'This has been put back already.',
  'trash-emptied': 'The Trash is empty.',
  'trash-full':
    'The Trash is full, so an access token cannot move anything more to it. Please empty some of it on the website first.',
  'record-conflict': `This {label, select, ${ONE}} was changed somewhere else after the copy you were working from, so your change was not saved.`,
  'record-gone': `This {label, select, ${ONE}} is no longer there: it was removed or moved to the Trash.`,
  'firing-links-full': 'A recipe can be linked to at most {most} firing logs. Unlink one to link another.',
  'account-limit':
    'An account can keep up to {limit} records in all: recipes, materials, notes, firing logs and the rest together. Please remove some to save more.',

  // Importing an account export (server/routes/import_routes.ts).
  'import-not-export': 'This is not a Glazecalc data file. Please choose the JSON file from Download my data.',
  'import-newer': 'This file was made by a newer version of Glazecalc. Please reload the page and try again.',
  'import-too-many': 'This file holds {count} records. One import can take up to {most}. Nothing was imported.',
  'import-invalid':
    '{count, plural, one {# record in this file cannot be read.} other {# records in this file cannot be read.}} Nothing was imported.',
  'import-over-limit':
    'This import would add {count} records, but your account has room for {room} more. Nothing was imported.',
  'import-busy': 'An import into this account is already under way. Please wait for it to finish.',
  'import-failed': 'The import did not work because of a problem on our side. Nothing was imported.',
  'import-done': 'The import is done.',
  'import-undone': 'The import was taken back.',
  'import-undo-gone': 'This import can no longer be undone.',

  // Share links (server/routes/share_routes.ts).
  'not-shared': 'This recipe is not shared, or the link is not complete.',
  'share-stopped': 'The recipe is no longer shared. Its link no longer opens it.',

  // Access tokens (server/lib/token_auth.ts).
  'token-invalid': 'The access token is not valid, has expired or was revoked.',
  'token-scope': 'The access token does not allow this.',
  'token-not-here': 'This can only be done signed in on the website, not with an access token.',

  // The account page's access tokens (server/routes/token_routes.ts).
  'token-name': 'Please give the token a name of 1 to {most} characters.',
  'token-expiry-choices': 'Please choose when the token expires: after {choices} days.',
  'token-scope-choices': 'Please choose whether the token can only read your records, or read and change them.',
  'token-write-expiry':
    'A token that can change your records stops working after at most {most} days. Please choose a shorter time.',
  'token-needs-confirmed-email': 'Please confirm your email before making an access token.',
  'token-limit': 'An account can have up to {most} access tokens at once. Please revoke one you no longer use first.',
  'token-made': 'Your access token is ready. Copy it now: it will not be shown again.',
  'token-revoked': 'The access token was revoked. It no longer works.',
  'tokens-revoked':
    '{count, plural, =0 {No access tokens were working.} one {# access token was revoked.} other {# access tokens were revoked.}}',
  'token-not-found': 'No access token with that id.',
  // Connecting an AI assistant (the consent page, server/oauth/interactions.ts).
  'connect-not-found':
    'This request to connect an app has ended or was already answered. Please start again in the app.',
  'connect-trial': 'A trial cannot connect apps. Please create a free account first.',
  'connect-needs-confirmed-email': 'Please confirm your email before connecting an app.',
  'connect-decision': 'Please choose whether to allow the app.',

  // Connected apps (server/routes/connection_routes.ts).
  'connection-restored':
    '{count, plural, =0 {Nothing was put back.} one {# record was put back from the Trash.} other {# records were put back from the Trash.}}',
  'connection-restored-skipped':
    '{count, plural, =0 {Nothing was put back.} one {# record was put back from the Trash.} other {# records were put back from the Trash.}} {skipped, plural, one {# was left in the Trash, because a record with the same id is already in its list.} other {# were left in the Trash, because records with the same ids are already in their lists.}}',

  // Confirm before changes (server/lib/pending_changes.ts, docs/adr/0025-confirm-before-changes.md).
  'confirm-setting-invalid':
    'Please choose when changes from apps need your approval: never, only removals, or every change.',
  'confirm-setting-saved': 'Saved. Changes from apps and access tokens now follow this choice.',
  'confirmation-needed':
    'Nothing changed yet. This account asks to approve changes made with access tokens: the person can approve this one on the Glazecalc website, at the address given, within {minutes, plural, one {# minute} other {# minutes}}, and it is made then. GET /api/pending-changes/ and its pendingId, with this token, says what came of it.',
  'pending-too-many':
    'Nothing was changed: {most} changes are already waiting for approval on this account. The person can approve or decline those first.',
  'pending-too-many-app':
    'Nothing was changed: {most} changes from this app or access token are already waiting for approval. The person can approve or decline those first.',
  'pending-not-found':
    'There is no change waiting at this address. It may have been decided already, or waited too long.',
  'pending-waiting': 'This change is waiting for the person to approve it.',
  'pending-declined': 'Nothing was changed: the person did not approve this change.',
  'pending-token-gone':
    'Nothing was changed: the app or access token that asked for it was revoked or has expired, or no longer allows it.',
  'pending-conflict':
    'Nothing was changed: what it would change was changed after it was asked for. Ask again if it is still wanted.',
  'pending-failed': 'Nothing was changed: Glazecalc could not make this change because of a problem on its side.',
  'pending-made': 'Done: the change was made.',
  'pending-approved-all':
    '{made, plural, =0 {No changes were made.} one {# change was made.} other {# changes were made.}}{notMade, plural, =0 {} one { # could not be made.} other { # could not be made.}}',
  'pending-declined-all':
    '{count, plural, =0 {No changes were waiting.} one {# change was declined: nothing was changed.} other {# changes were declined: nothing was changed.}}',
  'pending-create': `Save a new ${KIND}{named, select, yes { “{title}”} other {}}.`,
  'pending-change': `Change the ${KIND}{named, select, yes { “{title}”} other {}}: {fields}.`,
  'pending-undo': `Undo the last change to the ${KIND}{named, select, yes { “{title}”} other {}}.`,
  'pending-trash': `Move the ${KIND}{named, select, yes { “{title}”} other {}} to the Trash.`,
  'pending-restore': `Put the ${KIND}{named, select, yes { “{title}”} other {}} back from the Trash.`,
  'pending-shelf-add': 'Mark as on hand: {names}.',
  'pending-shelf-remove': 'Take off the materials on hand: {names}.',
  'pending-shelf-undo': 'Put the materials on hand back as they were before their last change.',
  'pending-firing-link':
    'Link the firing log{logNamed, select, yes { “{log}”} other {}} to the recipe{named, select, yes { “{title}”} other {}}.',
  'pending-firing-change':
    'Change the firing log{logNamed, select, yes { “{log}”} other {}} linked to the recipe{named, select, yes { “{title}”} other {}}: {fields}.',
  'pending-firing-unlink':
    'Take the firing log{logNamed, select, yes { “{log}”} other {}} off the recipe{named, select, yes { “{title}”} other {}}.',

  // Requests in general.
  'not-found': 'Not found',
  'other-site': 'Requests from other sites are not accepted.',
  'invalid-input': 'Some of the information sent is not valid.',
  'too-large': 'That is more than can be saved at once.',
  'bad-request': 'Bad request',
  'server-error': 'Server Error',
  'too-many-sign-ins': 'Too many sign-in attempts. ' + WAIT,
  'too-many-sign-ups': 'Too many new accounts from this address. Please try again later.',
  'too-many-trials': 'Too many trials from this address. Please try again later, or create a free account.',
  'too-many-resets': 'Too many password reset requests. ' + WAIT,
  'too-many-email-links': 'Too many emails requested. ' + WAIT,
  'too-many-attempts': 'Too many attempts. ' + WAIT,
  'too-many-codes': 'Too many codes tried. ' + WAIT,
  'too-many-tokens': 'Too many access tokens that do not work were tried from this address. ' + WAIT,
  'too-many-shared-views': 'Too many shared recipes were opened from this address. ' + WAIT,
  'too-many-deletes':
    'This access token has moved too many records to the Trash in the last hour. Please try again later.',
  'too-many-changes':
    'Too many changes were made to this account with access tokens. Please wait a while and try again; changes on the website still work.',
  'too-many-saves': 'Too many changes were saved to this account in a short time. Please wait a while and try again.',
  'too-many-requests': 'Too many requests from this address. ' + WAIT,
  'too-many-mcp': 'Too many requests to the Glazecalc tools for AI assistants. ' + WAIT,
  'too-many-oauth': 'Too many requests to connect apps from this address. ' + WAIT,
  'too-many-registrations': 'Too many apps registered themselves. Please try again later.',
  'too-many-imports': 'Too many imports into this account in the last hour. Please try again later.'
} satisfies Record<string, Text>;

export type MessageCode = keyof typeof MESSAGES;

/** The English text of a message. */
export function textOf(code: MessageCode, params: Params = {}): string {
  const text: Text = MESSAGES[code];
  if (typeof text === 'function') return text(params);
  // An ICU message, with its values.
  return text.includes('{') ? String(new IntlMessageFormat(text, 'en').format(params)) : text;
}

/**
 * A message as the API sends it: { code, msg }, with params when it has values
 * and anything else the response carries (the field it is about, an email).
 */
export function say(code: MessageCode, params?: Params, extra: Record<string, unknown> = {}) {
  return { code, msg: textOf(code, params), ...(params ? { params } : {}), ...extra };
}
