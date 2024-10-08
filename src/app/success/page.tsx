import React from "react";
import Redirect from "../components/redirect";

export default function SuccessPage() {
    return (
      <div className="text-center pt-20">
        <h1 className="text-4xl">Payment successful</h1>
        <p>Your payment has been successful.</p>
        <Redirect />
      </div>
    );
  }
