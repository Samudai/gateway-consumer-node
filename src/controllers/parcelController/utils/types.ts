/**
 * Auth Type
 * @typedef {Auth} Auth
 *
 */
export type Auth = {
    walletAddress: string;
    signature: string;
    auth_msg: string;
};

/**
 * ErrorResponse Type
 * @typedef {ErrorResponse} ErrorResponse
 *
 */
export type ErrorResponse = {
    error: string;
    message: string;
};

/**
 * TxData Type
 * @typedef {TxData} TxData
 *
 */
export type TxData = {
    proposalName: string;
    description: string;
    disbursement: Disbursement[];
};

/**
 * Disbursement Type
 * @typedef {Disbursement} Disbursement
 *
 */
export type Disbursement = {
    token_address: string;
    amount: number;
    address: string;
    tag_name: string;
    category: string;
    amount_type: string; // USD | TOKEN
    referenceLink: string;
};
