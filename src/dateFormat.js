// Each Intl.DateTimeFormat holds native ICU memory the garbage collector does
// not see, so one built at every call (every scan, every widget render) makes
// the container grow until it is killed: build each formatter once and reuse it.
const formatters = new Map();

/**
 * The cached formatter of a locale and options. A constructor error (unknown
 * time zone) is thrown as before and nothing is cached.
 * @param {string|undefined} locale
 * @param {Intl.DateTimeFormatOptions} options
 * @returns {Intl.DateTimeFormat}
 */
export function dateTimeFormat(locale, options) {
  const key = `${locale ?? ''}|${JSON.stringify(options)}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, options);
    formatters.set(key, formatter);
  }
  return formatter;
}
