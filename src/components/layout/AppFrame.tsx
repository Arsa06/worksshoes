import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from '../common/BottomNav';

const AppFrame: React.FC = () => {
  const location = useLocation();
  const hideNav = ['/', '/signin', '/signup'].includes(location.pathname);

  return (
    <div className="app-frame">
      <Outlet />
      {!hideNav && <BottomNav />}
    </div>
  );
};

export default AppFrame;
