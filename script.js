
const convert=document.getElementById("convert");
const form=document.getElementById("form");
const inputEl=document.getElementById("input");
const fromUnitEl=document.getElementById("fromUnit");
 const toUnitEl=document.getElementById("toUnit");
 const text=document.getElementById("text")
convert.addEventListener("click",() =>{
    const input=inputEl.value;
    const fromUnit=fromUnitEl.value;
    const toUnit=toUnitEl.value;
    let value;
   if (fromUnit === "Fahrenheit") {
    value = (input - 32) / 1.8;
  } else if (fromUnit === "Kelvin") {
    value = input - 273.15;
  } else {
    value = input;
  }
  if (toUnit === "Fahrenheit") {
    value = value * 1.8 + 32;
  } else if (toUnit === "Kelvin") {
    value = value + 273.15;
  }
  text.textContent= ` ${input} ${fromUnit} is ${value.toFixed(2)} ${toUnit}`;
});
function toggleButton() {
  if (inputEl.value && fromUnitEl.value && toUnitEl.value) {
    convert.disabled = false;
  } else {
    convert.disabled = true;
  }
}


form.addEventListener("input", toggleButton);
