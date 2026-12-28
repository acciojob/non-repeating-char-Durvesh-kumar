function firstNonRepeatedChar(str) {
 // Write your code here
	if (!str) {
		return null
	}

    const frequencyMap = new Map();

	for(const char of str) {
		frequencyMap.set(char, (frequencyMap.get(char) || 0) + 1);
	}

	for(const char of str) {
		if (frequencyMap.get(char) === 1) {
			return char;
		}
	}

	return null;
}
const input = prompt("Enter a string");
alert(firstNonRepeatedChar(input)); 
