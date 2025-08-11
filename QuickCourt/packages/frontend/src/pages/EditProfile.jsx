import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const EditProfile = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    oldPassword: '',
    newPassword: ''
  });
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    navigate('/profile');
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      oldPassword: '',
      newPassword: ''
    });
  };

  return (
    <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
      <div className="flex flex-wrap justify-between gap-3 p-4">
        <p className={`tracking-light text-[32px] font-bold leading-tight min-w-72 transition-colors duration-200 ${
          isDark ? 'text-white' : 'text-[#101817]'
        }`}>
          Edit Profile
        </p>
      </div>

      <div className="flex p-4">
        <div className="flex w-full flex-col gap-4 items-center">
          <div className="flex gap-4 flex-col items-center">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32"
              style={{
                backgroundImage: `url("https://example.com/avatar.jpg")`
              }}
            />
            <div className="flex flex-col items-center justify-center">
              <p className={`text-[22px] font-bold leading-tight tracking-[-0.015em] text-center transition-colors duration-200 ${
                isDark ? 'text-white' : 'text-[#101817]'
              }`}>
                Sophia Clark
              </p>
              <p className={`text-base font-normal leading-normal text-center transition-colors duration-200 ${
                isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
              }`}>
                Profile Completion: 75%
              </p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className={`text-base font-medium leading-normal pb-2 transition-colors duration-200 ${
              isDark ? 'text-white' : 'text-[#101817]'
            }`}>
              Full Name
            </p>
            <input
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-0 border h-14 p-[15px] text-base font-normal leading-normal transition-colors duration-200 ${
                isDark 
                  ? 'bg-[#1f2e2c] text-white border-[#3d5c57] focus:border-[#67ccbd] placeholder-[#9dbeb9]' 
                  : 'bg-[#f9fbfb] text-[#101817] border-[#d4e2e0] focus:border-[#67ccbd] placeholder-[#5c8a83]'
              }`}
            />
          </label>
        </div>

        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className={`text-base font-medium leading-normal pb-2 transition-colors duration-200 ${
              isDark ? 'text-white' : 'text-[#101817]'
            }`}>
              Email
            </p>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-0 border h-14 p-[15px] text-base font-normal leading-normal transition-colors duration-200 ${
                isDark 
                  ? 'bg-[#1f2e2c] text-white border-[#3d5c57] focus:border-[#67ccbd] placeholder-[#9dbeb9]' 
                  : 'bg-[#f9fbfb] text-[#101817] border-[#d4e2e0] focus:border-[#67ccbd] placeholder-[#5c8a83]'
              }`}
            />
          </label>
        </div>

        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className={`text-base font-medium leading-normal pb-2 transition-colors duration-200 ${
              isDark ? 'text-white' : 'text-[#101817]'
            }`}>
              Old Password
            </p>
            <div className="flex w-full flex-1 items-stretch rounded-lg">
              <input
                type={showOldPassword ? "text" : "password"}
                name="oldPassword"
                value={formData.oldPassword}
                onChange={handleInputChange}
                className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-0 border h-14 p-[15px] rounded-r-none border-r-0 pr-2 text-base font-normal leading-normal transition-colors duration-200 ${
                  isDark 
                    ? 'bg-[#1f2e2c] text-white border-[#3d5c57] focus:border-[#67ccbd] placeholder-[#9dbeb9]' 
                    : 'bg-[#f9fbfb] text-[#101817] border-[#d4e2e0] focus:border-[#67ccbd] placeholder-[#5c8a83]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowOldPassword(!showOldPassword)}
                className={`flex border items-center justify-center pr-[15px] rounded-r-lg border-l-0 transition-colors duration-200 ${
                  isDark 
                    ? 'text-[#9dbeb9] border-[#3d5c57] bg-[#1f2e2c]' 
                    : 'text-[#5c8a83] border-[#d4e2e0] bg-[#f9fbfb]'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" />
                </svg>
              </button>
            </div>
          </label>
        </div>

        <div className="flex max-w-[480px] flex-wrap items-end gap-4 px-4 py-3">
          <label className="flex flex-col min-w-40 flex-1">
            <p className={`text-base font-medium leading-normal pb-2 transition-colors duration-200 ${
              isDark ? 'text-white' : 'text-[#101817]'
            }`}>
              New Password
            </p>
            <div className="flex w-full flex-1 items-stretch rounded-lg">
              <input
                type={showNewPassword ? "text" : "password"}
                name="newPassword"
                value={formData.newPassword}
                onChange={handleInputChange}
                placeholder="Enter new password"
                className={`form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg focus:outline-0 focus:ring-0 border h-14 p-[15px] rounded-r-none border-r-0 pr-2 text-base font-normal leading-normal transition-colors duration-200 ${
                  isDark 
                    ? 'bg-[#1f2e2c] text-white border-[#3d5c57] focus:border-[#67ccbd] placeholder-[#9dbeb9]' 
                    : 'bg-[#f9fbfb] text-[#101817] border-[#d4e2e0] focus:border-[#67ccbd] placeholder-[#5c8a83]'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowNewPassword(!showNewPassword)}
                className={`flex border items-center justify-center pr-[15px] rounded-r-lg border-l-0 transition-colors duration-200 ${
                  isDark 
                    ? 'text-[#9dbeb9] border-[#3d5c57] bg-[#1f2e2c]' 
                    : 'text-[#5c8a83] border-[#d4e2e0] bg-[#f9fbfb]'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z" />
                </svg>
              </button>
            </div>
          </label>
        </div>

        <div className="flex justify-stretch">
          <div className="flex flex-1 gap-3 flex-wrap px-4 py-3 justify-end">
            <button
              type="button"
              onClick={handleReset}
              className={`flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 ${
                isDark 
                  ? 'bg-[#1f2e2c] text-white border border-[#3d5c57] hover:bg-[#2b403d]' 
                  : 'bg-[#eaf1f0] text-[#101817] hover:bg-[#d4e2e0]'
              }`}
            >
              <span className="truncate">Reset</span>
            </button>
            <button
              type="submit"
              className={`flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 ${
                isDark 
                  ? 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]' 
                  : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
              }`}
            >
              <span className="truncate">Save</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;