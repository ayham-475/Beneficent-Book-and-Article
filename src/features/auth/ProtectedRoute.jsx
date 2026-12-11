import { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { AuthContext } from './auther';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F6F4] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-[#0F5E42]/20 border-t-[#0F5E42] rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && allowedRoles.length > 0) {
    const isAdminByType = user.type === 'Admin' || user.role === 'Admin';
    const hasPermission =
      allowedRoles.includes(user.is_staff) ||
      allowedRoles.includes(user.is_superuser) ||
      (allowedRoles.includes(true) && isAdminByType);

    if (!hasPermission) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }
  }

  return children;
};

export default ProtectedRoute;
