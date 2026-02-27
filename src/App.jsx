import { useState } from "react";
import { InputBox } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo.js";

function App() {
  const [amount, setAmount] = useState("");
  const [from, setFrom] = useState("inr");
  const [to, setTo] = useState("usd");
  const [convertedAmount, setConvertedAmount] = useState("0");

  const currencyInfo = useCurrencyInfo(from);

  const options = Object.keys(currencyInfo);
  const rate = currencyInfo[to];

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    const numericAmount = Number.parseFloat(amount);
    const targetRate = currencyInfo[to];

    if (Number.isNaN(numericAmount) || !targetRate) {
      setConvertedAmount("0");
      return;
    }

    setConvertedAmount((numericAmount * targetRate).toFixed(4));
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-950 via-blue-950 to-slate-900 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-2xl">
        <div className="mb-6 text-center sm:mb-8">
          <p className="mb-2 inline-block rounded-full border border-blue-300/30 bg-blue-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-200">
            Live Foreign Exchange
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Currency Converter
          </h1>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Convert values with real-time exchange rates in a clean, professional
            interface.
          </p>
        </div>

        <div className="rounded-3xl border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur-xl sm:p-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
            className="space-y-4"
          >
            <div className="w-full">
              <InputBox
                label="From"
                amount={amount}
                onAmountChange={(amount) => setAmount(amount)}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
              />
            </div>

            <div className="relative flex justify-center">
              <button
                type="button"
                className="group inline-flex items-center gap-2 rounded-full border border-blue-300/40 bg-blue-500/20 px-4 py-2 text-sm font-semibold text-blue-100 transition hover:bg-blue-500/30"
                onClick={swap}
              >
                Swap
              </button>
            </div>

            <div className="w-full">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>

            <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-center">
              <p className="text-xs uppercase tracking-widest text-slate-300">
                Current rate
              </p>
              <p className="mt-1 text-sm font-semibold text-white sm:text-base">
                1 {from.toUpperCase()} = {rate ? rate.toFixed(4) : "--"}{" "}
                {to.toUpperCase()}
              </p>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-900/40 transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-slate-300">
            Rates are provided by the public currency API and may update daily.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
