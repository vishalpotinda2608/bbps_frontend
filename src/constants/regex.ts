const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const EMAIL_REGEX = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;
const ALPHABET_REGEX = /^[A-Za-z\s]+$/;
const NUMBER_REGEX = /^[0-9]+$/;
const ALPHANUMERIC_REGEX = /^[A-Za-z0-9]+$/
const PASSWORD_REGEX = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
const URL_REGEX = /^(https?:\/\/)?([\w\d-]+\.)+[\w-]{2,}(\/.+)*\/?$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;
// const GSTIN_REGEX =
//   /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;
const GSTIN_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/; 
const VPA_REGEX = /^[\w.-]+@[\w]{2,}$/;
const B2BID_REGEX=/^([^\\"]){1,100}$/;
const PIN_REGEX =/^[1-9]{1}[0-9]{2}\s{0,1}[0-9]{3}$/;
const ACCO_REGEX = /^[0-9]{9,18}$/;
const CIN_REGEX = /^([LUu]{1})([0-9]{5})([A-Za-z]{2})([0-9]{4})([A-Za-z]{3})([0-9]{6})$/;
const DIN_REGEX = /^[0-9]{8}$/;

// PO REGEX
const ADDRESS_LINE_REGEX = /^[^'\n\r]{0,256}$/;
const HSN_CODE_REGEX=/^[0-9]{4,8}$/;
const LINE_OF_REF_REGEX=/^([^\"]){1,50}$/;
const PRODUCT_SERIAL_REGEX=/^([^\"]){1,20}$/;
const ITEM_CODE_REGEX=/^([^\"]){1,35}$/;
const PROD_DESC_REGEX=/^([^\"]){1,256}$/;
const BAR_CODE_REGEX = /^[a-zA-Z0-9]{3,30}$/;
const UNIT_REGEX=/^[a-zA-Z]{3,8}$/;
const ORIGIN_COUNTRY_REGEX=/^[a-zA-Z]{2}$/;
const BATCH_NUMBER=/^[a-zA-Z0-9]{3,20}$/;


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
  B2BID_REGEX,
  PIN_REGEX,
  ACCO_REGEX,
  CIN_REGEX,
  DIN_REGEX,
  ADDRESS_LINE_REGEX,
  HSN_CODE_REGEX,
  LINE_OF_REF_REGEX,
  PRODUCT_SERIAL_REGEX,
  ITEM_CODE_REGEX,
  PROD_DESC_REGEX,
  BAR_CODE_REGEX,
  UNIT_REGEX,
  ORIGIN_COUNTRY_REGEX,
  BATCH_NUMBER,
};
