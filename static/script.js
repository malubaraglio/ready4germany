// Ready4Germany - CS50x Final Project 2026
// AI Assistance: Claude (Anthropic) was used as a coding assistant
// to help debug errors, suggest improvements, and explain concepts.
// All code was written, reviewed and understood by the me.
let exchangeRate = null;

async function fetchRate() {
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/EUR');
        const data = await response.json();
        exchangeRate = data.rates.BRL;
        document.getElementById('rate').textContent = exchangeRate.toFixed(2);
    } catch (error) {
        document.getElementById('rate').textContent = 'unavailable';
    }
}

function convertQuick(brl) {
    document.getElementById('brl-input').value = brl;
    if (exchangeRate) {
        document.getElementById('eur-input').value = (brl / exchangeRate).toFixed(2);
    }
}

const brlInput = document.getElementById('brl-input');
const eurInput = document.getElementById('eur-input');

if (brlInput) {
    brlInput.addEventListener('input', () => {
        if (exchangeRate) {
            eurInput.value = (brlInput.value / exchangeRate).toFixed(2);
        }
    });

    eurInput.addEventListener('input', () => {
        if (exchangeRate) {
            brlInput.value = (eurInput.value * exchangeRate).toFixed(2);
        }
    });

    fetchRate();
}
let exchangeRateBudget = null;

async function fetchRateBudget() {
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/EUR');
        const data = await response.json();
        exchangeRateBudget = data.rates.BRL;
    } catch (error) {
        exchangeRateBudget = 5.8;
    }
}

function selectCity(city, rent, food, transport, utilities, entertainment) {
    document.querySelectorAll('.city-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    document.getElementById('selected-city-title').textContent = '📍 ' + city;
    document.getElementById('sliders').style.display = 'block';

    document.getElementById('rent').value = rent;
    document.getElementById('food').value = food;
    document.getElementById('transport').value = transport;
    document.getElementById('utilities').value = utilities;
    document.getElementById('entertainment').value = entertainment;

    updateBudget();
}

function updateBudget() {
    const rent = parseInt(document.getElementById('rent').value);
    const food = parseInt(document.getElementById('food').value);
    const transport = parseInt(document.getElementById('transport').value);
    const utilities = parseInt(document.getElementById('utilities').value);
    const entertainment = parseInt(document.getElementById('entertainment').value);

    document.getElementById('rent-val').textContent = '€' + rent;
    document.getElementById('food-val').textContent = '€' + food;
    document.getElementById('transport-val').textContent = '€' + transport;
    document.getElementById('utilities-val').textContent = '€' + utilities;
    document.getElementById('entertainment-val').textContent = '€' + entertainment;

    const total = rent + food + transport + utilities + entertainment;
    document.getElementById('total-eur').textContent = '€' + total;

    if (exchangeRateBudget) {
        const totalBRL = (total * exchangeRateBudget).toFixed(2);
        document.getElementById('total-brl').textContent = 'R$' + parseFloat(totalBRL).toLocaleString('pt-BR');
    }

    let tip = '';
    if (total < 1200) tip = '🟢 Great! This is a very budget-friendly plan.';
    else if (total < 1600) tip = '🟡 Reasonable budget for a student in Germany.';
    else if (total < 2000) tip = '🟠 A bit high — consider adjusting some expenses.';
    else tip = '🔴 This is quite expensive. Try reducing rent or entertainment.';

    document.getElementById('budget-tip').textContent = tip;
}

fetchRateBudget();
function filterUnis(course, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    document.querySelectorAll('.uni-card').forEach(card => {
        if (course === 'all' || card.dataset.courses.includes(course)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}
