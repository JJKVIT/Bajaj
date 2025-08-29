const express = require('express');
const router = express.Router();

function getOddNumbers(arr) {
    if (!Array.isArray(arr)) return [];

    const oddNumbers = arr.filter(item => {
        const num = Number(item);
        if (!isNaN(num)) {
            return num % 2 !== 0; 
        }
        return false;
    });

    return oddNumbers;
}

function getEvenNumbers(arr) {
    if (!Array.isArray(arr)) return [];

    const oddNumbers = arr.filter(item => {
        const num = Number(item);
        if (!isNaN(num)) {
            return num % 2 === 0; 
        }
        return false;
    });

    return oddNumbers;
}

function getAlphabets(arr) {
    if (!Array.isArray(arr)) return [];

    const alphabets = arr
        .filter(item => typeof item === "string" && /^[A-Za-z]+$/.test(item))
        .map(item => item.toUpperCase());

    return alphabets;
}

function getSchars(arr) {
    if (!Array.isArray(arr)) return [];

    return arr.filter(item => {
        if (typeof item !== "string") item = String(item);
        return /[^A-Za-z0-9]/.test(item);
    });
}


function getSum(arr) {
    if (!Array.isArray(arr)) return "0";

    const sum = arr.reduce((acc, item) => {
        const num = Number(item);
        if (!isNaN(num)) {
            return acc + num;
        }
        return acc;
    }, 0);

    return sum.toString();
}

function getConcatString(arr) {
    if (!Array.isArray(arr)) return "";

    let letters = [];
    arr.forEach(item => {
        if (typeof item === "string") {
            letters.push(...item.match(/[a-zA-Z]/g) || []);
        }
    });

    letters = letters.reverse();

    const result = letters.map((char, index) => {
        return index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
    });

    return result.join("");
}

router.post("/bfhl", (req, res) => {
    const user_id = "john_doe_17091999";
    const email = "john@xyz.com";
    const roll_number = "ABCD123";
    try {
        const dataArray = req.body.data;
        if(dataArray.length == 0){
            res.status(400).send("No data received")
        };

        odd_numbers = getOddNumbers(dataArray);
        even_numbers = getEvenNumbers(dataArray);
        alpha = getAlphabets(dataArray);
        sChar = getSchars(dataArray);
        sum = getSum(dataArray);
        concat = getConcatString(dataArray);

        return res.status(200).send({
            "is_success": true,
            "user_id": user_id,
            "email" : email,
            "roll_number": roll_number,
            "odd_numbers": odd_numbers,
            "even_numbers": even_numbers,
            "alphabets": alpha,
            "special_characters": sChar,
            "sum": sum,
            "concat_string": concat
        });
    } catch (err) {
        return res.status(500).send({
            "is_success": false,
            "Error": err.message,
        });
    }
});

module.exports = router;
