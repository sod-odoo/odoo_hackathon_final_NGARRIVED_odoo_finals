import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../contexts/ThemeContext';
import FacilityLayout from '../facility/FacilityLayout';

const ProfileLayout = ({ 
  user,
  children,
  onEditProfile,
  completionPercentage = null
}) => {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  return (
    <FacilityLayout>
      <div className="flex flex-1 justify-center">
        <div className="layout-content-container flex flex-col max-w-[800px] w-full">
          {/* Profile Header */}
          <div className="flex p-6 border-b border-[#d4e2e0] dark:border-[#3d5c57]">
            <div className="flex gap-6 items-start">
              {/* Profile Photo */}
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32 flex-shrink-0"
                style={{ backgroundImage: `url(${user.avatar})` }}
              />
              
              {/* Profile Info */}
              <div className="flex flex-col gap-4 flex-1">
                <div>
                  <h1 className={`text-3xl font-bold leading-tight tracking-[-0.015em] transition-colors duration-200 ${
                    isDark ? 'text-white' : 'text-[#101817]'
                  }`}>
                    {user.name}
                  </h1>
                  <p className={`text-lg font-medium leading-normal mt-2 transition-colors duration-200 ${
                    isDark ? 'text-[#9dbeb9]' : 'text-[#5c8a83]'
                  }`}>
                    {user.contact}
                  </p>
                </div>
                
                {/* Edit Profile Button */}
                <button
                  onClick={onEditProfile}
                  className={`flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 ${
                    isDark 
                      ? 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]' 
                      : 'bg-[#67ccbd] text-white hover:bg-[#5c8a83]'
                  }`}
                >
                  <span className="truncate">Edit Profile</span>
                </button>
              </div>
            </div>
          </div>

          {/* Profile Content */}
          <div className="flex-1 p-6">
            {children}
          </div>

          {/* Logout Button */}
          <div className="flex justify-end p-6 border-t border-[#d4e2e0] dark:border-[#3d5c57]">
            <button
              onClick={() => navigate('/login')}
              className={`flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-6 text-sm font-bold leading-normal tracking-[0.015em] transition-colors duration-200 ${
                isDark 
                  ? 'bg-[#1f2e2c] text-white border border-[#3d5c57] hover:bg-[#2b403d]' 
                  : 'bg-[#eaf1f0] text-[#101817] hover:bg-[#d4e2e0]'
              }`}
            >
              <span className="truncate">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </FacilityLayout>
  );
};

export default ProfileLayout;
