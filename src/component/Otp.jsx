import { useEffect, useRef, useState } from 'react';

export default function Otp({ otpLength = 6 }) {
  const [otpFields, setOtpFields] = useState(new Array(otpLength).fill(''));
  // console.log(otpFields);
  const ref = useRef([]);

  const handleKeyDown = (e, index) => {
    const copyOtpField = [...otpFields];
    const key = e.key;
    // console.log(key);
    if (key === 'Backspace') {
      copyOtpField[index] = '';
      setOtpFields(copyOtpField);
      if (index > 0) ref.current[index - 1].focus();
      return;
    }
    if (key === 'ArrowLeft') {
      if (index > 0) ref.current[index - 1].focus();
      return;
    }

    if (key === 'ArrowRight') {
      if (index < otpFields.length - 1) ref.current[index + 1].focus();
      return;
    }

    if (isNaN(key)) return;

    copyOtpField[index] = key;

    if (index + 1 < otpFields.length) {
      ref.current[index + 1].focus();
    }
    setOtpFields(copyOtpField);
  };

  // useEffect(() => {
  //   ref.current["0"].focus();
  // }, []);

  return (
    <div className="container">
      {otpFields.map((value, index) => {
        return (
          <input
            key={index}
            type="text"
            ref={(currentInput) => (ref.current[index] = currentInput)}
            value={value}
            onKeyDown={(e) => handleKeyDown(e, index)}
          />
        );
      })}
    </div>
  );
}
