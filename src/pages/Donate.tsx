import { useId, useState } from "react";
import { Heart, LockKeyhole } from "lucide-react";
import { Link } from "react-router";
import { PageIntro } from "../components/ui/PageIntro";
import { DemoNotice } from "../components/ui/DemoNotice";
import { SiteImage } from "../components/ui/SiteImage";
export function Donate() {
  const prefix = useId();
  const [frequency, setFrequency] = useState("once");
  const [amount, setAmount] = useState("25");
  const [custom, setCustom] = useState("");
  const value = amount === "custom" ? custom : amount;
  const valid =
    /^\d+(\.\d{1,2})?$/.test(value) &&
    Number(value) > 0 &&
    Number.isFinite(Number(value)) &&
    Number(value) <= Number.MAX_SAFE_INTEGER / 100;
  const formatted = valid
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(Number(value))
    : "Choose an amount";
  return (
    <>
      <PageIntro
        eyebrow="Support Vimaan Suan Foundation"
        title={
          <>
            A little support.
            <br /> A lot of <em>heart.</em>
          </>
        }
      >
        <p>
          Explore a way to support the foundation. Every act of kindness begins
          with a choice.
        </p>
      </PageIntro>
      <section className="container donation-layout">
        <div className="donation-story">
          <SiteImage image="donateSupporting" priority />
          <div className="prose">
            <p className="eyebrow">Give with care</p>
            <h2>
              Make room for
              <br /> <em>something kind.</em>
            </h2>
            <p>
              Your interest in supporting VSF matters. This page is a preview of
              how giving could work, with clear choices and room for official
              donation instructions.
            </p>
            <p>
              We’ll share approved information about the foundation’s needs and
              how donations are used once confirmed. No specific financial
              impact is claimed here.
            </p>
          </div>
        </div>
        <div className="donation-panel">
          <div className="donation-panel-heading">
            <Heart size={26} strokeWidth={1.3} aria-hidden="true" />
            <h2>Choose your support</h2>
          </div>
          <p className="form-introduction">
            All amounts are in US dollars (USD).
          </p>
          <DemoNotice payment />
          <fieldset className="choice-fieldset">
            <legend>How often?</legend>
            <div className="frequency-options">
              {[
                { value: "once", label: "One-time" },
                { value: "monthly", label: "Monthly" },
              ].map((option) => (
                <label className="choice-label" key={option.value}>
                  <input
                    type="radio"
                    name="frequency"
                    value={option.value}
                    checked={frequency === option.value}
                    onChange={() => setFrequency(option.value)}
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="choice-fieldset">
            <legend>Choose an amount (USD)</legend>
            <div className="amount-options">
              {["10", "25", "50", "100"].map((option) => (
                <label className="choice-label" key={option}>
                  <input
                    type="radio"
                    name="donation-amount"
                    value={option}
                    checked={amount === option}
                    onChange={() => setAmount(option)}
                  />
                  <span>${option}</span>
                </label>
              ))}
            </div>
            <label className="choice-label custom-choice">
              <input
                type="radio"
                name="donation-amount"
                value="custom"
                checked={amount === "custom"}
                onChange={() => setAmount("custom")}
              />
              <span>Choose a custom amount</span>
            </label>
          </fieldset>
          <div className="field custom-amount">
            <label htmlFor={`${prefix}-custom`}>Custom amount (USD)</label>
            <div className="currency-input">
              <span aria-hidden="true">$</span>
              <input
                id={`${prefix}-custom`}
                type="number"
                min="0.01"
                step="0.01"
                inputMode="decimal"
                value={custom}
                placeholder="0.00"
                disabled={amount !== "custom"}
                onChange={(event) => setCustom(event.target.value)}
                aria-invalid={amount === "custom" && !valid ? true : undefined}
                aria-describedby={`${prefix}-amount-help`}
              />
            </div>
            <p
              id={`${prefix}-amount-help`}
              className={
                amount === "custom" && !valid ? "field-error" : "field-hint"
              }
            >
              {amount === "custom" && !valid
                ? "Enter a positive USD amount with up to two decimal places."
                : "Choose “custom amount” above to enter your own amount."}
            </p>
          </div>
          <div className="donation-summary" aria-live="polite">
            <span>Your selection</span>
            <strong>
              {formatted}
              {valid && frequency === "monthly" ? (
                <small> / month</small>
              ) : null}
            </strong>
            <span>
              {frequency === "monthly"
                ? "Monthly support selected · no subscription will be created"
                : "One-time support selected · no charge will be made"}
            </span>
          </div>
          <button className="button button-disabled payment-disabled" disabled>
            <LockKeyhole size={17} aria-hidden="true" />
            Payment unavailable in demo mode
          </button>
          <p className="privacy-note">
            No payment gateway is connected. No payment credentials are
            requested, and this selection is not saved.
          </p>
        </div>
      </section>
      <section className="section container donation-instructions">
        <p className="eyebrow">Official ways to give</p>
        <h2>
          Clear information.
          <br /> <em>Thoughtful support.</em>
        </h2>
        <div className="content-note">
          <strong>Donation instructions pending VSF approval</strong>
          <p>
            Verified payment methods, official donation instructions and any
            recurring donation terms will be added here after approval. No bank
            details or donation links have been invented.
          </p>
        </div>
        <Link className="text-link" to="/contact">
          Questions about supporting VSF?
        </Link>
      </section>
    </>
  );
}
