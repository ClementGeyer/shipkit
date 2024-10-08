import React from "react";
import Redirect from "../components/redirect";

export default function CancelPage() {
    return (
      <div className="text-center pt-20">
        <h1 className="text-4xl">Payment failed</h1>
        <p>Your payment has failed. You can try again.</p>
        <Redirect />
      </div>
    );
  }
