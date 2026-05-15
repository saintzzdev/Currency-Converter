const currencyFrom = document.getElementById('from-select');
const currencyTo = document.getElementById('to-select');
const currencyInput = document.getElementById('amount-input');
const convertionBtn = document.getElementById('convert-btn');
const resultAmount = document.getElementById('result-amount');
const resultRate = document.getElementById('result-rate');
const swapBtn = document.getElementById('swap-btn');

let amountConvert = 0;

// API config.

const API_KEY = '1d7324e426d6b7ead68a82fe';
const BASE_URL = `https://v6.exchangerate-api.com/v6/${API_KEY}`; // ✅ sin /latest

const getResponseApi = async () => { 
     const responseData = await fetch(`${BASE_URL}/latest/USD`);
     const parseData = await responseData.json();
     return parseData;
};

const getCurrency = async () => {
    const currency = await getResponseApi()
    const conversionRates = currency.conversion_rates
    const currencyKeys = Object.keys(conversionRates);
    return currencyKeys;

}

const convert = async (currFrom, currTo, amount) => {
    const url = `${BASE_URL}/pair/${currFrom}/${currTo}/${amount}`;
    const responseData = await fetch(url);
    const parseData = await responseData.json();
    return parseData;
};

async function getRates(currency){  // ✅ recibe el parámetro
    try {
        const response = await getResponseApi() // ✅ usa currency

        console.log(response);

    } catch (error){
        console.error(error);
    }
}

const renderOptions = async () => {
      const currencyKeys = await getCurrency();
       currencyFrom.innerHTML = `${currencyKeys.map(key => {
        return `<option value="${key}">${key}</option>`
    })}`

    currencyTo.innerHTML = `${currencyKeys.map(key => {
        return `<option value="${key}">${key}</option>`
    })}`
};

renderOptions();

currencyInput.addEventListener('input', function(){
    amountConvert = currencyInput.value;
});



const updateConversion = async () =>{
    const result = await convert(currencyFrom.value, currencyTo.value, amountConvert);
  console.log(result);

  resultAmount.textContent = `${result.conversion_result.toFixed(2)} ${currencyTo.value}`;
  resultRate.textContent = result.conversion_rate;
};

convertionBtn.addEventListener('click', updateConversion);


swapBtn.addEventListener('click', async function(){
    const temp = currencyFrom.value;
    currencyFrom.value = currencyTo.value;
    currencyTo.value = temp;

    await updateConversion();
});
console.log(amountConvert);