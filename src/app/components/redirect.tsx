'use client';
import React, { useState, useEffect } from "react";
import { redirect } from 'next/navigation'

export default function Redirect() {
    const [value, setValue] = useState(3);

    useEffect(() => {
        if (value > 0) {
        const timer = setTimeout(() => {
            setValue(v => v - 1);
        }, 1000);

        return () => clearTimeout(timer);
        } else {
        redirect('/');
        }
    }, [value]);

    const countdownStyle = {
        "--value": value.toString()
    } as React.CSSProperties;

    return(
        <span className="countdown gap-1 mt-32">
          You will be redirected in
          <span style={countdownStyle}></span>
        </span>
    );
}