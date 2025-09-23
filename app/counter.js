"use client";
import { useState } from "react";


export default function Counter() {
const [count, setCount] = useState(0);

    const IncrementCount = () => {
        setCount(count + 1);
    }

    return (
        <div>
            <p>現在のアカウント</p>
            <button onClick={IncrementCount}>カウントを増やす</button>
        </div>
    );
}