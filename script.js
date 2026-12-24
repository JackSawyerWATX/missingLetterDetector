function fearNotLetter(str) {
  for (let i = 0; i < str.length; i++) {
    const currentCode = str.charCodeAt(i);
    const expectedCode = str.charCodeAt(0) + i;

    if (currentCode !== expectedCode) {
      return String.fromCharCode(expectedCode);
    }
  }

  return undefined;
}

console.log(fearNotLetter("abcdefghijklmnopqrstuvwxyz"))