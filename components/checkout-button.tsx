"use client";

interface CheckoutButtonProps {
  label: string;
  variant?: "primary" | "secondary";
}

export function CheckoutButton({ label, variant = "primary" }: CheckoutButtonProps) {
  const handleCheckout = () => {
    window.dispatchEvent(new CustomEvent("openCheckout"));
  };

  const cls = variant === "primary" ? "btn btn-primary" : "btn btn-secondary";

  return (
    <button onClick={handleCheckout} className={cls}>
      {label}
    </button>
  );
}
