import type { CountryCode } from "libphonenumber-js/min";
import { isPhone } from "./funnel";

/**
 * Phone numbers with the right country code: "0333 1234567" from Pakistan becomes +923331234567, never +10333....
 * The number rules are a separate download, fetched while the visitor fills in the first step.
 */
let rules: Promise<typeof import("libphonenumber-js/min")> | undefined;
const phoneRules = () =>
  (rules ??= import("libphonenumber-js/min").catch((e) => {
    rules = undefined; // try again next time
    throw e;
  }));

export type Country = { code: string; name: string; dial: string };

/** Every country with its calling code, by name. */
export async function countries(): Promise<Country[]> {
  const { getCountries, getCountryCallingCode } = await phoneRules();
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  return getCountries()
    .map((code) => ({ code, name: names.of(code) ?? code, dial: `+${getCountryCallingCode(code)}` }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Where the visitor seems to be: from their connection (live site), else the browser's language, else the US. */
export async function guessCountry(): Promise<string> {
  const { isSupportedCountry } = await phoneRules();
  try {
    const { country } = await (await fetch("/api/country/")).json();
    if (isSupportedCountry(country)) return country;
  } catch {
    // the visitor can still pick
  }
  const region = navigator.language.match(/-([A-Z]{2})$/)?.[1] ?? "";
  return isSupportedCountry(region) ? region : "US";
}

/**
 * The full number (+923331234567) and its country, or null when it can't be a phone number there. A number typed with
 * its own + code wins over the picked country.
 */
export async function fullPhone(typed: string, country: string): Promise<{ phone: string; country: string } | null> {
  try {
    const { parsePhoneNumberFromString, getCountries, getCountryCallingCode } = await phoneRules();
    const getCountryForDial = (dial: string) =>
      ({ "1": "US", "44": "GB", "7": "RU", "39": "IT", "61": "AU" })[dial] ?? getCountries().find((c) => getCountryCallingCode(c) === dial);
    const n = parsePhoneNumberFromString(typed, country as CountryCode);
    if (!n?.isPossible()) return null;
    // Some codes are shared (+44 is also Jersey): keep the picked country if it fits, else the code's main one
    const fits = n.country ?? (n.getPossibleCountries().includes(country as CountryCode) ? country : getCountryForDial(n.countryCallingCode));
    return { phone: n.number, country: fits ?? country };
  } catch {
    return isPhone(typed) ? { phone: typed, country } : null; // rules didn't load: never block the lead
  }
}
