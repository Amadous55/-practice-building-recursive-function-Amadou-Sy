function reverseString (str) {
    if (str.length === 0 ) {
        return "";
    }
    if (str.length === 1) {
        return str; 
    }
    return str[str.length -1] + reverseString(str.slice(0, -1)); 
}


console.log(reverseString("Amadou Sy"));
console.log(reverseString("Help"));
console.log(reverseString("does it work")) 
console.log(reverseString("t")) 
console.log(reverseString("")) 