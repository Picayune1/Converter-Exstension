const btn_convert = document.getElementById("convert-button");
const container1 = document.getElementById("feet-container");
const container2 = document.getElementById("volume-container");
const container3 = document.getElementById("mass-container");

function feetConversion(number) {
    let result = number * 3.281;
    return +result.toFixed(3)
};

function feetConversion2(number) {
    let result = number / 3.281;
    return +result.toFixed(3)
};

function volumeConversion (number) {
    let result = number / 3.785;
    return +result.toFixed(3);
}

function volumeConversion2 (number) {
    let result = number * 3.785;
    return +result.toFixed(3);
}

function massConversion (number) {
    let result = number * 2.205;
    return +result.toFixed(3);
}

function massConversion2 (number) {
    let result = number / 2.205;
    return +result.toFixed(3);
}

function displayWipe() {
    container1.innerHTML = "<h4>Length (Meter/Feet)</h4>";
    container2.innerHTML = "<h4>Volume (Liters/Gallons)</h4>";
    container3.innerHTML = "<h4>Mass (Kilograms/Pounds)</h4>";
}

function display(result) {
    const ptag1 = document.createElement("p");
    const ptag2 = document.createElement("p");
    const ptag3 = document.createElement("p");
    ptag1.innerHTML = sentenceBuilder("meters", "feet", result, feetConversion(result), feetConversion2(result));
    ptag2.innerHTML = sentenceBuilder("liters", "gallons", result, volumeConversion(result), volumeConversion2(result));
    ptag3.innerHTML = sentenceBuilder("kilos", "pounds", result, massConversion(result), massConversion2(result));
    container1.appendChild(ptag1);
    container2.appendChild(ptag2);
    container3.appendChild(ptag3);
}

function sentenceBuilder(unit1, unit2, value1, value2, value3) {
    return `${value1} ${unit1} = ${value2} ${unit2} | ${value1} ${unit2} = ${value3} ${unit1}`;
}

btn_convert.addEventListener("click", ()  => {
    const input_number = document.getElementById("main-input");
    result = Number(input_number.value);
    displayWipe();
    display(result);
})
