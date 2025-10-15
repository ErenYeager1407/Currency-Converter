import {useEffect, useState} from "react"

function useCurrencyInfo(currency) {
    const [data, setData] = useState({})

    useEffect(() => {
        fetch(`https://api.exchangerate-api.com/v4/latest/${currency.toUpperCase()}`)
            .then((res) => res.json())
            .then((res) => {
                console.log("Rates from exchangerate-api:", res.rates);
                setData(res.rates);
            })
            .catch((err) => {
                console.error("Currency fetch failed:", err);
                setData({});
            });
    }, [currency])

    return data;
}


export default useCurrencyInfo;