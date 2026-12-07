import { useRef, useState } from "react";

const SERVICE_OPTIONS = [
  "Business planning",
  "Process review",
  "Growth readiness"
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_FORM = {
  fullName: "",
  email: "",
  service: "",
  acknowledged: false
};

export default function RegistrationForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const fullNameRef = useRef(null);
  const emailRef = useRef(null);
  const serviceRef = useRef(null);
  const acknowledgedRef = useRef(null);
  const statusRef = useRef(null);

  function validateField(name, value) {
    switch (name) {
      case "fullName": {
        const trimmed = value.trim();
        if (!trimmed) return "Please enter your full name.";
        if (trimmed.length < 2) return "Full name must be at least 2 characters.";
        return "";
      }
      case "email": {
        const trimmed = value.trim();
        if (!trimmed) return "Please enter your email address.";
        if (!EMAIL_PATTERN.test(trimmed)) return "Please enter a valid email address.";
        return "";
      }
      case "service":
        if (!SERVICE_OPTIONS.includes(value)) return "Please select a service of interest.";
        return "";
      case "acknowledged":
        if (!value) return "Please confirm you understand this form is local only.";
        return "";
      default:
        return "";
    }
  }

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({ ...prev, [name]: nextValue }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(name, nextValue)
      }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(false);

    const nextErrors = {
      fullName: validateField("fullName", formData.fullName),
      email: validateField("email", formData.email),
      service: validateField("service", formData.service),
      acknowledged: validateField("acknowledged", formData.acknowledged)
    };

    setErrors(nextErrors);

    if (nextErrors.fullName) {
      fullNameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.service) {
      serviceRef.current?.focus();
      return;
    }
    if (nextErrors.acknowledged) {
      acknowledgedRef.current?.focus();
      return;
    }

    setErrors({});
    setFormData(INITIAL_FORM);
    setSubmitted(true);

    window.requestAnimationFrame(() => {
      statusRef.current?.focus();
    });
  }

  return (
    <section id="registration" className="registration" aria-labelledby="registration-heading">
      <div className="container registration-grid">
        <div className="registration-copy">
          <h2 id="registration-heading" className="section-title">
            Register your interest
          </h2>
          <p className="section-intro">
            Explore the right service for your team.
            <br />
            All fields are required.
          </p>
        </div>

        <form className="registration-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="full-name" className="form-label">
              Full name
            </label>
            <input
              ref={fullNameRef}
              id="full-name"
              name="fullName"
              type="text"
              className={`form-control${errors.fullName ? " is-invalid" : ""}`}
              placeholder="Enter your name"
              autoComplete="name"
              value={formData.fullName}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "full-name-error" : undefined}
            />
            {errors.fullName && (
              <p id="full-name-error" className="field-error" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="email-address" className="form-label">
              Email address
            </label>
            <input
              ref={emailRef}
              id="email-address"
              name="email"
              type="email"
              className={`form-control${errors.email ? " is-invalid" : ""}`}
              placeholder="name@example.com"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-address-error" : undefined}
            />
            {errors.email && (
              <p id="email-address-error" className="field-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="service-of-interest" className="form-label">
              Service of interest
            </label>
            <select
              ref={serviceRef}
              id="service-of-interest"
              name="service"
              className={`form-control form-select${errors.service ? " is-invalid" : ""}`}
              value={formData.service}
              onChange={handleChange}
              required
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? "service-error" : undefined}
            >
              <option value="">Select a service</option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.service && (
              <p id="service-error" className="field-error" role="alert">
                {errors.service}
              </p>
            )}
          </div>

          <div className="form-field form-field--checkbox">
            <div className="checkbox-row">
              <input
                ref={acknowledgedRef}
                id="local-only"
                name="acknowledged"
                type="checkbox"
                className="form-checkbox"
                checked={formData.acknowledged}
                onChange={handleChange}
                required
                aria-invalid={Boolean(errors.acknowledged)}
                aria-describedby={errors.acknowledged ? "acknowledged-error" : undefined}
              />
              <label htmlFor="local-only" className="checkbox-label">
                I understand this form is local only.
              </label>
            </div>
            {errors.acknowledged && (
              <p id="acknowledged-error" className="field-error" role="alert">
                {errors.acknowledged}
              </p>
            )}
          </div>

          <button type="submit" className="btn btn-primary submit-btn">
            Submit interest
          </button>

          <p className="privacy-note">No information is transmitted or stored.</p>

          <div
            ref={statusRef}
            className={`form-status${submitted ? " is-visible" : ""}`}
            role="status"
            aria-live="polite"
            tabIndex={submitted ? -1 : undefined}
          >
            {submitted ? "Interest registered locally. No information has been sent." : ""}
          </div>
        </form>
      </div>
    </section>
  );
}