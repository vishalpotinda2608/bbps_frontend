const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const EMAIL_REGEX = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;
const ALPHABET_REGEX = /^[A-Za-z\s]+$/;
const NUMBER_REGEX = /^[0-9]+$/;
const ALPHANUMERIC_REGEX = '/^[A-Za-z0-9]+$/'
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
const URL_REGEX = /^(https?:\/\/)?([\w\d-]+\.)+[\w-]{2,}(\/.+)*\/?$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;
const GSTIN_REGEX =
  /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;
const VPA_REGEX = /^[\w.-]+@[\w]{2,}$/;
const B2BID_REGEX=/^([^\\"]){1,100}$/;

export {
  PAN_REGEX,
  EMAIL_REGEX,
  MOBILE_REGEX,
  ALPHABET_REGEX,
  NUMBER_REGEX,
  ALPHANUMERIC_REGEX,
  PASSWORD_REGEX,
  URL_REGEX,
  DATE_REGEX,
  IFSC_REGEX,
  GSTIN_REGEX,
  VPA_REGEX,
  B2BID_REGEX
};
