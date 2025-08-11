import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ProfileLayout from '../components/profile/ProfileLayout';

const OwnerProfile = () => {
  const navigate = useNavigate();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Mock user data - replace with actual user data from your auth context
  const user = {
    name: 'Sophia Carter',
    contact: 'Owner',
    avatar: 'https://example.com/avatar.jpg',
    joinedYear: 2021,
    about: 'Sophia Carter is the owner of QuickCourt, a platform for booking sports facilities. She is passionate about sports and making it easier for people to find and book courts.',
    email: 'sophia.carter@email.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA'
  };

  const handleEditProfile = () => {
    navigate('/edit-profile');
  };

  const handleSettingClick = (setting) => {
    switch (setting) {
      case 'password':
        navigate('/change-password');
        break;
      case 'notifications':
        navigate('/notifications');
        break;
      case 'payment':
        navigate('/payment-methods');
        break;
      case 'logout':
        // Handle logout
        navigate('/login');
        break;
      default:
        break;
    }
  };

  return (
    <ProfileLayout
      user={user}
      onEditProfile={handleEditProfile}
    >
      <h2 className="text-[#101817] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
        About
      </h2>
      <p className="text-[#101817] text-base font-normal leading-normal pb-3 pt-1 px-4">
        {user.about}
      </p>

      <h2 className="text-[#101817] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
        Contact Information
      </h2>
      <div className="p-4 grid grid-cols-[20%_1fr] gap-x-6">
        <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#d4e2e0] py-5">
          <p className="text-[#5c8a83] text-sm font-normal leading-normal">Email</p>
          <p className="text-[#101817] text-sm font-normal leading-normal">{user.email}</p>
        </div>
        <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#d4e2e0] py-5">
          <p className="text-[#5c8a83] text-sm font-normal leading-normal">Phone</p>
          <p className="text-[#101817] text-sm font-normal leading-normal">{user.phone}</p>
        </div>
        <div className="col-span-2 grid grid-cols-subgrid border-t border-t-[#d4e2e0] py-5">
          <p className="text-[#5c8a83] text-sm font-normal leading-normal">Location</p>
          <p className="text-[#101817] text-sm font-normal leading-normal">{user.location}</p>
        </div>
      </div>

      <h2 className="text-[#101817] text-[22px] font-bold leading-tight tracking-[-0.015em] px-4 pb-3 pt-5">
        Account Settings
      </h2>
      
      {/* Settings Menu */}
      {[
        { id: 'password', label: 'Change Password' },
        { id: 'notifications', label: 'Notifications' },
        { id: 'payment', label: 'Payment Methods' },
        { id: 'logout', label: 'Logout' }
      ].map((setting) => (
        <div 
          key={setting.id}
          className="flex items-center gap-4 bg-[#f9fbfb] px-4 min-h-14 justify-between cursor-pointer hover:bg-[#eaf1f0]"
          onClick={() => handleSettingClick(setting.id)}
        >
          <p className="text-[#101817] text-base font-normal leading-normal flex-1 truncate">
            {setting.label}
          </p>
          <div className="shrink-0">
            <div className="text-[#101817] flex size-7 items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z" />
              </svg>
            </div>
          </div>
        </div>
      ))}
    </ProfileLayout>
  );
};

export default OwnerProfile;