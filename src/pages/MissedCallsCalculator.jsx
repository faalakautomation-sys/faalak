import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { API_BASE_URL } from "../api/config";
import { industryPresets } from "../data/industryPresets";

const currency = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  maximumFractionDigits: 0,
});

const RangeControl = ({ id, label, hint, value, min, max, step, displayValue, onChange }) => (
  <div className="faalak-calculator-control">
    <div className="mb-3 flex items-baseline justify-between gap-4">
      <div>
        <label htmlFor={id} className="text-sm leading-6 text-[#606a7a] sm:text-base">
          {label}
        </label>
        {hint && <p className="mt-1 text-xs leading-5 text-[#82786f]">{hint}</p>}
      </div>
      <output htmlFor={id} className="shrink-0 text-sm font-semibold tabular-nums text-[#24211e] sm:text-base">
        {displayValue}
      </output>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
      style={{ "--range-progress": `${((value - min) / (max - min)) * 100}%` }}
      className="faalak-calculator-range w-full"
    />
    <div className="mt-1 flex justify-between text-[11px] text-[#938a81]" aria-hidden="true">
      <span>{min}</span>
      <span>{max}</span>
    </div>
  </div>
);

const MissedCallsCalculator = () => {
  const [industry, setIndustry] = useState(industryPresets[0]);
  const [missedCalls, setMissedCalls] = useState(industryPresets[0].missedCalls);
  const [conversionRate, setConversionRate] = useState(industryPresets[0].conversionRate);
  const [averageRevenue, setAverageRevenue] = useState(industryPresets[0].averageCustomerValue);
  const [email, setEmail] = useState("");
  const [emailSubmitting, setEmailSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState(null);

  const estimate = useMemo(() => {
    const bookingsLost = Math.round(missedCalls * (conversionRate / 100));
    const monthlyRevenueLost = bookingsLost * averageRevenue;

    return {
      bookingsLost,
      monthlyRevenueLost,
      yearlyRevenueLost: monthlyRevenueLost * 12,
      revenuePerConversionPoint: Math.round(missedCalls * 0.01 * averageRevenue),
    };
  }, [averageRevenue, conversionRate, missedCalls]);

  const handleIndustrySelect = (selectedIndustry) => {
    setIndustry(selectedIndustry);
    setMissedCalls(selectedIndustry.missedCalls);
    setConversionRate(selectedIndustry.conversionRate);
    setAverageRevenue(selectedIndustry.averageCustomerValue);
  };

  const handleEmailBreakdown = async (event) => {
    event.preventDefault();
    setEmailSubmitting(true);
    setEmailStatus(null);

    try {
      const response = await fetch(`${API_BASE_URL}/calculator/email-estimate`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(API_BASE_URL.includes("ngrok") ? { "ngrok-skip-browser-warning": "true" } : {}),
        },
        body: JSON.stringify({
          email,
          industry: industry.name,
          missedCalls,
          conversionRate,
          averageRevenue,
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to email your estimate right now.");
      }

      setEmailStatus({
        type: "success",
        message: "Thanks for visiting Faalak. Your estimate is on its way, and our team has been notified.",
      });
      setEmail("");
    } catch (error) {
      setEmailStatus({
        type: "error",
        message: error.message || "Unable to email your estimate right now.",
      });
    } finally {
      setEmailSubmitting(false);
    }
  };

  const handleBookDemo = () => {
    window.dispatchEvent(new Event("open-retell-widget"));
  };

  return (
    <section
      id="missed-call-calculator"
      aria-labelledby="missed-calls-heading"
      className="faalak-calculator-page scroll-mt-24 px-4 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16 xl:px-24"
    >
      <div className="mx-auto max-w-7xl">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="border border-[#ded8d0] bg-[#f5f3ef] px-5 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12"
        >
          <h1
            id="missed-calls-heading"
            className="font-display max-w-2xl text-3xl font-semibold leading-[1.06] tracking-[-0.045em] text-[#171717] sm:text-4xl md:text-5xl"
          >
            How much Business/Dollars are you missing?
          </h1>

          <div className="mt-9 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <fieldset>
                <legend className="text-xs font-bold uppercase tracking-[0.18em] text-sky-700">
                  Industry
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {industryPresets.map((item) => {
                    const isSelected = industry.name === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => handleIndustrySelect(item)}
                        className={`rounded-full border px-4 py-2 text-sm transition ${
                          isSelected
                            ? "border-sky-500 bg-sky-500 text-white"
                            : "border-[#ddd6ce] bg-white text-[#39342f] hover:border-emerald-400"
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-8 space-y-6">
                <RangeControl
                  id="missed-calls-range"
                  label="Missed calls each month"
                  hint="Not sure? Check your phone bill or call log for unanswered calls."
                  value={missedCalls}
                  min={0}
                  max={500}
                  step={5}
                  displayValue={missedCalls}
                  onChange={setMissedCalls}
                />
                <RangeControl
                  id="conversion-rate-range"
                  label="% of missed calls that may have turned into customers"
                  value={conversionRate}
                  min={1}
                  max={100}
                  step={1}
                  displayValue={`${conversionRate}%`}
                  onChange={setConversionRate}
                />
                <RangeControl
                  id="average-revenue-range"
                  label="Average value of a new customer"
                  value={averageRevenue}
                  min={0}
                  max={10000}
                  step={10}
                  displayValue={currency.format(averageRevenue)}
                  onChange={setAverageRevenue}
                />
              </div>
            </div>

            <div className="border-t border-[#e2ddd6] pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-sm text-[#606a7a]">Estimated revenue missed each month</p>
              <motion.p
                key={estimate.monthlyRevenueLost}
                initial={{ opacity: 0.55, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                aria-live="polite"
                className="mt-2 font-display text-5xl font-semibold tracking-[-0.055em] text-[#171717] sm:text-6xl lg:text-7xl"
              >
                {currency.format(estimate.monthlyRevenueLost)}
              </motion.p>
              <span className="mt-3 block h-[2px] w-16 bg-emerald-500" />
              <p className="mt-5 max-w-md text-sm leading-6 text-[#606a7a] sm:text-base">
                About {estimate.bookingsLost} bookings from {missedCalls} missed calls, at{" "}
                {currency.format(averageRevenue)} each.
              </p>
              <p className="mt-3 text-sm font-semibold text-[#0054a8]">
                Pays for itself after just a few booked calls.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-y border-[#e2ddd6] py-5">
                <div>
                  <p className="text-lg font-semibold tabular-nums text-[#24211e] sm:text-xl">
                    {currency.format(estimate.yearlyRevenueLost)}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#82786f]">estimated per year</p>
                </div>
                <div>
                  <p className="text-lg font-semibold tabular-nums text-[#24211e] sm:text-xl">
                    {estimate.bookingsLost}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#82786f]">bookings / month</p>
                </div>
                <div>
                  <p className="text-lg font-semibold tabular-nums text-[#24211e] sm:text-xl">
                    {missedCalls}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#82786f]">calls not answered</p>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#606a7a]">
                Every 1% more calls you convert = about{" "}
                <span className="font-semibold text-[#24211e]">
                  {currency.format(estimate.revenuePerConversionPoint)}/month
                </span>
              </p>

              <div className="mt-7 space-y-4">
                <button
                  type="button"
                  onClick={handleBookDemo}
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-600"
                >
                  Book a free consultation
                </button>
                <form onSubmit={handleEmailBreakdown} className="flex flex-col gap-2 sm:flex-row">
                  <label className="sr-only" htmlFor="calculator-email">Email address</label>
                  <input
                    id="calculator-email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    maxLength={254}
                    autoComplete="email"
                    placeholder="Your email address"
                    className="min-h-12 min-w-0 flex-1 rounded-xl border border-[#d8d1c9] bg-white px-4 py-3 text-sm text-[#24211e] outline-none placeholder:text-gray-400 focus:border-[#0054a8]"
                  />
                  <button
                    type="submit"
                    disabled={emailSubmitting}
                    className="inline-flex min-h-12 items-center justify-center rounded-xl border border-[#d8d1c9] bg-white px-6 py-3 text-sm font-semibold text-[#24211e] transition hover:-translate-y-0.5 hover:border-[#b9a99a] hover:bg-[#fbfaf8] disabled:cursor-wait disabled:opacity-60"
                  >
                    {emailSubmitting ? "Sending…" : "Email me the estimate"}
                  </button>
                </form>
                {emailStatus && (
                  <p
                    role={emailStatus.type === "error" ? "alert" : "status"}
                    className={`text-sm leading-6 ${emailStatus.type === "error" ? "text-amber-800" : "text-emerald-700"}`}
                  >
                    {emailStatus.message}
                  </p>
                )}
                <p className="text-xs leading-5 text-[#82786f]">
                  We&apos;ll email your requested estimate and notify our team; submitting your email does not sign you up for marketing.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-9 text-xs leading-5 text-[#82786f]">
            Estimates are illustrative only and use rounded booking counts. Actual results vary by business, call handling, and deployment.
          </p>
        </motion.section>
      </div>
    </section>
  );
};

export default MissedCallsCalculator;
