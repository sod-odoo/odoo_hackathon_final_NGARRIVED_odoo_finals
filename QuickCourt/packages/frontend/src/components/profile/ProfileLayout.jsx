import React from 'react';
import { useNavigate } from 'react-router-dom';
import FacilityLayout from '../facility/FacilityLayout';

const ProfileLayout = ({ 
  user,
  children,
  onEditProfile,
  completionPercentage = null
}) => {
  const navigate = useNavigate();

  return (
    <FacilityLayout>
      <div className="flex flex-1 justify-center gap-1">
        <div className="layout-content-container flex flex-col w-80">
        <div className="flex p-4">
          <div className="flex w-full flex-col gap-4 items-center">
            <div className="flex gap-4 flex-col items-center">
              <div
                className="bg-center bg-no-repeat aspect-square bg-cover rounded-full min-h-32 w-32"
                style={{ backgroundImage: `url(${user.avatar})` }}
              />
              <div className="flex flex-col items-center justify-center">
                <p className="text-[#101817] text-[22px] font-bold leading-tight tracking-[-0.015em] text-center">
                  {user.name}
                </p>
                <p className="text-[#5c8a83] text-base font-normal leading-normal text-center">
                  {user.contact}
                </p>
              </div>
            </div>
            <button
              onClick={onEditProfile}
              className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#eaf1f0] text-[#101817] text-sm font-bold leading-normal tracking-[0.015em] w-full max-w-[480px] @[480px]:w-auto"
            >
              <span className="truncate">Edit Profile</span>
            </button>
          </div>
        </div>

        {children}

        {completionPercentage !== null && (
          <div className="flex flex-col gap-3 p-4">
            <div className="flex gap-6 justify-between">
              <p className="text-[#101817] text-base font-medium leading-normal">Profile Completion</p>
            </div>
            <div className="rounded bg-[#d4e2e0]">
              <div 
                className="h-2 rounded bg-[#67ccbd]" 
                style={{ width: `${completionPercentage}%` }}
              />
            </div>
            <p className="text-[#5c8a83] text-sm font-normal leading-normal">{completionPercentage}%</p>
          </div>
        )}

        <div className="flex px-4 py-3">
          <button
            onClick={() => navigate('/login')}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 flex-1 bg-[#eaf1f0] text-[#101817] text-sm font-bold leading-normal tracking-[0.015em]"
          >
            <span className="truncate">Logout</span>
          </button>
        </div>
      </div>
      <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
        {children}
      </div>
      </div>
    </FacilityLayout>
  );
};

export default ProfileLayout;
