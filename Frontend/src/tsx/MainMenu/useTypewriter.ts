import { useEffect, useState } from "react";

export function useTypewriter(text: string, speed: number = 13) {
    const [typedText, setTypedText] = useState("");

    useEffect(() => {
        setTypedText("");

        let index = 0;
        const fullText = text;

        const interval = setInterval(() => {
            index++;
            setTypedText(fullText.slice(0, index));

            if (index >= fullText.length) {
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed]);

    return typedText;
}