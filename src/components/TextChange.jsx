import { useState, useEffect } from "react";

const TextChange = () => {
  // const texts = ["Hi, I'm Sehar Tahir", "Hi, I'm Sehar Tahir", "Hi, I'm Sehar Tahir"]
  const [currentText, setCurrentText] = useState("");
  const [endValue, setEndValue] = useState(true);
  const [isForward, setIsForward] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const texts = ["Hi, I'm Yousuf", "Hi, I'm Yousuf", "Hi, I'm Yousuf"];
    const intervalId = setInterval(() => {
      setCurrentText(texts[index].substring(0, endValue));
      if (isForward) {
        setEndValue((prev) => prev + 1);
      } else {
        setEndValue((prev) => prev - 1);
      }
      if (endValue > texts[index].length + 10) {
        setIsForward(false);
      }
      if (endValue < 2.1) {
        setIsForward(true);
        setIndex((prev) => prev % texts.length);
      }
    }, 50);

    return () => clearInterval(intervalId);
  }, [endValue, isForward, index]);
  return (
    <div className="transition ease duration-300 bg-white text-[#465697] dark:bg-[#171d32] dark:text-white">
      {currentText}
    </div>
  );
};

export default TextChange;
