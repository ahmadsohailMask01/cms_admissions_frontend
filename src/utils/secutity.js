export const encode = (num,secretKey)=>{
    // Convert number to binary string
    let binaryStr = num.toString(2);

    // Pad the binary string to ensure minimum length
    while (binaryStr.length < 16) {
        binaryStr = '0' + binaryStr;
    }

    // Convert secret key to array of bytes
    let keyBytes = [];
    for (let i = 0; i < secretKey.length; i++) {
        keyBytes.push(secretKey.charCodeAt(i));
    }

    // XOR each byte of the binary string with the secret key bytes (cycled)
    let byteArray = [];
    for (let i = 0; i < binaryStr.length; i++) {
        let byteIndex = i % keyBytes.length;
        let byte = binaryStr.charCodeAt(i) ^ keyBytes[byteIndex];
        byteArray.push(byte);
    }

    // Convert XOR byte array to string
    let byteStr = String.fromCharCode.apply(null, byteArray);

    // Convert to base64 string
    let base64Str = btoa(byteStr);

    return base64Str;
};

export const decode = (str,secretKey)=>{
    // Convert base64 string to byte array
    let byteStr = atob(str);
    let byteArray = [];
    for (let i = 0; i < byteStr.length; i++) {
        byteArray.push(byteStr.charCodeAt(i));
    }

    // XOR each byte of the byte array with the secret key bytes (cycled)
    let binaryStr = '';
    for (let i = 0; i < byteArray.length; i++) {
        let byteIndex = i % secretKey.length;
        let byte = byteArray[i] ^ secretKey.charCodeAt(byteIndex);
        binaryStr += String.fromCharCode(byte);
    }

    // Convert binary string to number
    let num = parseInt(binaryStr, 2);

    return num;
}

