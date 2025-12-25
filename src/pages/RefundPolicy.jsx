import React from "react";

const RefundPolicy = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 text-gray-800">
      {/* Title */}
      <h1 className="text-3xl font-bold text-center mb-2">
        Refund Policy
      </h1>

      <p className="text-sm text-gray-500 text-center mb-10">
        Thank you for shopping with <strong>PrinterEdge</strong>
      </p>

      <div className="space-y-8 text-sm leading-relaxed">
        {/* Intro */}
        <section>
          <p>
            We want you to be completely satisfied with your purchase and are
            committed to providing high-quality products and excellent customer
            service. If you are not satisfied, please review our refund policy
            below.
          </p>
        </section>

        {/* 1. General Refund Policy */}
        <section>
          <h2 className="text-lg font-semibold mb-2">
            1. General Refund Policy
          </h2>
          <p>
            Refunds are available on certain products and services under the
            following conditions:
          </p>

          <ul className="list-disc ml-6 mt-2">
            <li>
              <strong>Eligibility:</strong> You must contact us within{" "}
              <strong>30 days</strong> of receiving the product. Items must be in
              original condition and packaging.
            </li>
            <li>
              <strong>Non-refundable items:</strong>
              <ul className="list-disc ml-6 mt-1">
                <li>Special-order items</li>
                <li>Used or damaged products (unless defective)</li>
              </ul>
            </li>
          </ul>
        </section>

        {/* 2. Return Process */}
        <section>
          <h2 className="text-lg font-semibold mb-2">2. Return Process</h2>
          <ul className="list-disc ml-6">
            <li>
              <strong>Contact Us:</strong> Email{" "}
              <strong>info@printeredge.com</strong> or call{" "}
              <strong>+1-877-419-4870</strong> with your order number.
            </li>
            <li>
              <strong>Return Authorization:</strong> Some returns require an RA
              number. Returns without authorization may be rejected.
            </li>
            <li>
              <strong>Shipping:</strong> Return shipping costs are the
              customer’s responsibility unless the item is defective or sent in
              error.
            </li>
            <li>
              <strong>Restocking Fee:</strong> A restocking fee of up to{" "}
              <strong>20%</strong> may apply.
            </li>
            <li>
              <strong>Refund Processing:</strong> Refunds are processed within{" "}
              <strong>7–10 business days</strong> after inspection.
            </li>
          </ul>
        </section>

        {/* 3. Damaged or Defective */}
        <section>
          <h2 className="text-lg font-semibold mb-2">
            3. Damaged or Defective Products
          </h2>
          <ul className="list-disc ml-6">
            <li>
              Notify us within <strong>7 days</strong> of delivery.
            </li>
            <li>
              Provide photos of damage and your order number.
            </li>
            <li>
              We will cover return shipping and offer a replacement or full
              refund.
            </li>
            <li>
              If a replacement is unavailable, a refund will be issued to the
              original payment method.
            </li>
          </ul>
        </section>

        {/* 4. Services */}
        <section>
          <h2 className="text-lg font-semibold mb-2">4. Services</h2>
          <p>
            If you are dissatisfied with a service, contact us within{" "}
            <strong>30 days</strong>. We may offer a full or partial refund based
            on the situation.
          </p>
          <p className="mt-2">
            <strong>Non-refundable services:</strong> Services already completed
            or delivered as agreed.
          </p>
        </section>

        {/* 5. Refund Method */}
        <section>
          <h2 className="text-lg font-semibold mb-2">5. Refund Method</h2>
          <ul className="list-disc ml-6">
            <li>
              <strong>Credit/Debit Cards:</strong> Refunds appear within{" "}
              <strong>5–10 business days</strong>.
            </li>
            <li>
              <strong>PayPal / Other Platforms:</strong> Refunded to the original
              account.
            </li>
          </ul>
        </section>

        {/* 6. Exchanges */}
        <section>
          <h2 className="text-lg font-semibold mb-2">6. Exchanges</h2>
          <p>
            Exchanges are subject to availability. You may request a refund and
            place a new order, or exchange the item if available.
          </p>
        </section>

        {/* 7. Exceptions */}
        <section>
          <h2 className="text-lg font-semibold mb-2">7. Exceptions</h2>
          <ul className="list-disc ml-6">
            <li>Opened or used items (unless defective)</li>
            <li>Digital or downloadable products</li>
            <li>Gift cards or prepaid items</li>
            <li>Final sale items</li>
          </ul>
        </section>

        {/* 8. Customer Support */}
        <section>
          <h2 className="text-lg font-semibold mb-2">8. Customer Support</h2>
          <p>
            If you have any questions regarding refunds or returns, contact us:
          </p>
          <ul className="list-disc ml-6">
          <li className="mt-2">
            <strong>PrinterEdge</strong>
            </li>
            <li>Email: <strong>info@printeredge.com</strong>
            </li>
            <li>Phone: <strong>+1-877-419-4870</strong>
            </li>
            <li>Address: 20503 Khole Springs Lane, Cypress, TX, 77433</li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default RefundPolicy;

