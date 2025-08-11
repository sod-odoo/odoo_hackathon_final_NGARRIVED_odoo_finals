import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Verification = () => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputRefs = useRef([]);

  // Mock email - replace with actual email from your auth context
  const userEmail = 'user@example.com';

  useEffect(() => {
    // Focus first input on mount
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleInputChange = (index, value) => {
    if (value.length > 1) {
      value = value[0];
    }

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Move to previous input on backspace if current input is empty
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
    // Move to previous input on left arrow
    else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1].focus();
    }
    // Move to next input on right arrow
    else if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleVerify = () => {
    const otpValue = otp.join('');
    // Handle OTP verification
    console.log('Verifying OTP:', otpValue);
    // Navigate to appropriate page after verification
    navigate('/dashboard');
  };

  const handleResendOtp = () => {
    // Handle resending OTP
    console.log('Resending OTP');
  };

  const handleEditEmail = () => {
    // Navigate back to signup/login page
    navigate('/signup');
  };

  return (
    <div className="px-40 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        <div className="@container">
          <div className="@[480px]:px-4 @[480px]:py-3">
            <div
              className="w-full bg-center bg-no-repeat bg-cover flex flex-col justify-end overflow-hidden bg-[#f9fbfb] @[480px]:rounded-lg min-h-80"
              style={{
                backgroundImage: `url("https://example.com/verification-bg.jpg")`
              }}
            />
          </div>
        </div>

        <h2 className="text-[#101817] tracking-light text-[28px] font-bold leading-tight px-4 text-center pb-3 pt-5">
          Verify Your Email
        </h2>
        <p className="text-[#101817] text-base font-normal leading-normal pb-3 pt-1 px-4 text-center">
          We've sent a code to your email: {userEmail}
        </p>

        <div className="flex justify-center px-4 py-3">
          <fieldset className="relative flex gap-4">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                className="flex h-14 w-12 text-center [appearance:textfield] focus:outline-0 focus:ring-0 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none border-0 border-b border-[#d4e2e0] focus:border-0 focus:border-b focus:border-[#d4e2e0] text-base font-normal leading-normal"
                type="number"
                maxLength={1}
                max={9}
                min={0}
                value={otp[index]}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
              />
            ))}
          </fieldset>
        </div>

        <div className="flex px-4 py-3 justify-center">
          <button
            onClick={handleVerify}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#67ccbd] text-[#101817] text-sm font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Verify & Continue</span>
          </button>
        </div>

        <button
          onClick={handleResendOtp}
          className="text-[#5c8a83] text-sm font-normal leading-normal pb-3 pt-1 px-4 text-center underline"
        >
          Resend OTP
        </button>
        <button
          onClick={handleEditEmail}
          className="text-[#5c8a83] text-sm font-normal leading-normal pb-3 pt-1 px-4 text-center underline"
        >
          Edit Email
        </button>
      </div>
    </div>
  );
};

export default Verification;