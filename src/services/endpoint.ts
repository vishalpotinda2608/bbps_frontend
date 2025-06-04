const BASE_URL = "http://10.103.31.43:8080/v1/";

const AUTH_TOKEN = "http://10.103.31.43:8080/api/auth/login"

const ONBOARDING_END_POINTS = {
    generateB2bId: BASE_URL+ "onboard/generate/b2bids",
    fetchUserData: BASE_URL + "onboard/fetch-user",
    verifyPan: BASE_URL + "onboard/verify/pan",
    verifyB2bId: BASE_URL + "onboard/b2bid/verify",
    addNewBusinessDetails: BASE_URL + "onboard/add-business-details",
    addBusinessIdentifier: BASE_URL + "onboard/add-business-identifier",
    editBusinessDetails: BASE_URL + "onboard/edit-business-details",
    editBusinessIdentifier: BASE_URL + "onboard/edit-business-identifier",
    addBusinessAddress: BASE_URL + "onboard/add-address",
    editBusinessAddress: BASE_URL + "onboard/edit-address",
    addAccountInfo: BASE_URL + "onboard/add-account-info",
    editAccountInfo: BASE_URL + "onboard/edit-account-info",
    uploadDocuments: BASE_URL + "onboard/upload-document",
    registerEntity: BASE_URL + "onboard/regEntity",
    checkUser: BASE_URL + 'onboard/check-user',
    enquiryStatus: BASE_URL + '/api/enquiry'
}

export{ BASE_URL, ONBOARDING_END_POINTS, AUTH_TOKEN}