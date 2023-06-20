import CryptoJS from 'crypto-js'
import crypto from 'crypto'

function generateRandomKey(length: any) {
  return crypto.randomBytes(length).toString('hex');
}

export const encryptAndSignData = async (data : any) => {
    try {

    // Convert data to a JSON string
    const jsonData = JSON.stringify(data);

    // Step 2: Encrypt the data
    const encJson = CryptoJS.AES.encrypt(jsonData, "KFDb4QlQDX79l3BrvrDrM4VUM9uWr1FDivG1BWJL7Cxk3gqWW2naTLUCJTlV").toString();
    // let encData = CryptoJS.enc.Base64.stringify(CryptoJS.enc.Utf8.parse(encJson))

    // Step 3: Generate a digital signature
    const signature = CryptoJS.HmacSHA256(encJson, "privateKey");

    // Step 4: Prepare the encrypted data and signature for sending
    const sendData = {
      ciphertext: encJson,
      signature: signature.toString()
    };

    return sendData;
    } catch (error) {
      console.error('Encryption and signing failed:', error);
      throw error;
    }
}