import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import DistributorDashboard from './components/distributor/DistributorDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import RelationshipManagerDashboard from './components/relationship-manager/RelationshipManagerDashboard';
import Sidebar from './components/Sidebar';

// Authentication Context
export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Mock data context
export const DataContext = createContext();

function App() {
  const [user, setUser] = useState(null);
  const [mockData, setMockData] = useState({
    relationshipManagers: [
      { id: 1, name: 'Sarah Manager', email: 'sarah@company.com', phone: '9876543210', status: 'Active', assignedDistributors: [1, 2] },
      { id: 2, name: 'Mike Manager', email: 'mike@company.com', phone: '9876543211', status: 'Active', assignedDistributors: [3] },
      { id: 3, name: 'Lisa Manager', email: 'lisa@company.com', phone: '9876543212', status: 'Active', assignedDistributors: [] },
    ],
    distributors: [
      { id: 1, name: 'John Distributor', status: 'Active', leads: 15, commission: 2500, relationshipManagerId: 1 },
      { id: 2, name: 'Jane Distributor', status: 'Active', leads: 8, commission: 1200, relationshipManagerId: 1 },
      { id: 3, name: 'Bob Distributor', status: 'Inactive', leads: 3, commission: 500, relationshipManagerId: 2 },
    ],
    leads: [
      { 
        id: 1, 
        distributorId: 1, 
        customerName: 'Ramesh', 
        productType: 'Loan', 
        contactNumber: '9876543210', 
        status: 'Pending',
        kycDocuments: [
          { documentType: 'Aadhaar Card', status: 'Verified' },
          { documentType: 'PAN Card', status: 'Verified' },
          { documentType: 'Bank Statement', status: 'Pending' }
        ]
      },
      { 
        id: 2, 
        distributorId: 1, 
        customerName: 'Suresh', 
        productType: 'Credit Card', 
        contactNumber: '9876543211', 
        status: 'Approved',
        kycDocuments: [
          { documentType: 'Aadhaar Card', status: 'Verified' },
          { documentType: 'PAN Card', status: 'Verified' },
          { documentType: 'Salary Slip', status: 'Verified' },
          { documentType: 'Bank Statement', status: 'Verified' }
        ]
      },
      { 
        id: 3, 
        distributorId: 2, 
        customerName: 'Priya', 
        productType: 'Mutual Fund', 
        contactNumber: '9876543212', 
        status: 'Rejected',
        kycDocuments: [
          { documentType: 'Aadhaar Card', status: 'Verified' }
        ]
      },
    ],
    products: [
      { id: 1, name: 'Loan', commissionRate: 2.5 },
      { id: 2, name: 'Credit Card', commissionRate: 1.8 },
      { id: 3, name: 'Mutual Fund', commissionRate: 1.2 },
      { id: 4, name: 'Bond', commissionRate: 0.8 },
      { id: 5, name: 'FD', commissionRate: 0.5 },
    ],
    payouts: [
      { id: 1, distributorId: 1, distributorName: 'John Distributor', amount: 2500, date: '2024-01-15' },
      { id: 2, distributorId: 2, distributorName: 'Jane Distributor', amount: 1200, date: '2024-01-10' },
    ]
  });

  const login = (username, password) => {
    // Hardcoded users
    const users = {
      'distributor1': { username: 'distributor1', password: 'pass123', role: 'distributor', name: 'John Distributor', id: 1 },
      'admin': { username: 'admin', password: 'admin123', role: 'admin', name: 'Admin User' },
      'rm1': { username: 'rm1', password: 'rm123', role: 'relationship-manager', name: 'Sarah Manager', id: 1 },
      'rm2': { username: 'rm2', password: 'rm123', role: 'relationship-manager', name: 'Mike Manager', id: 2 },
      'rm3': { username: 'rm3', password: 'rm123', role: 'relationship-manager', name: 'Lisa Manager', id: 3 }
    };

    const user = users[username];
    if (user && user.password === password) {
      setUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const updateMockData = (key, newData) => {
    setMockData(prev => ({
      ...prev,
      [key]: newData
    }));
  };

  if (!user) {
    return <Login onLogin={login} />;
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      <DataContext.Provider value={{ mockData, updateMockData }}>
        <Router>
          <div className="flex h-screen bg-gray-100">
            <Sidebar />
            <div className="flex-1 overflow-auto">
              <Routes>
                {user.role === 'distributor' ? (
                  <>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<DistributorDashboard />} />
                    <Route path="/submit-lead" element={<DistributorDashboard activeTab="submit-lead" />} />
                    <Route path="/lead-tracking" element={<DistributorDashboard activeTab="lead-tracking" />} />
                    <Route path="/commissions" element={<DistributorDashboard activeTab="commissions" />} />
                  </>
                ) : user.role === 'relationship-manager' ? (
                  <>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<RelationshipManagerDashboard />} />
                    <Route path="/lead-management" element={<RelationshipManagerDashboard activeTab="lead-management" />} />
                    <Route path="/performance" element={<RelationshipManagerDashboard activeTab="performance" />} />
                  </>
                ) : (
                  <>
                    <Route path="/" element={<Navigate to="/distributor-management" replace />} />
                    <Route path="/distributor-management" element={<AdminDashboard activeTab="distributor-management" />} />
                    <Route path="/relationship-manager-management" element={<AdminDashboard activeTab="relationship-manager-management" />} />
                    <Route path="/lead-oversight" element={<AdminDashboard activeTab="lead-oversight" />} />
                    <Route path="/product-catalog" element={<AdminDashboard activeTab="product-catalog" />} />
                    <Route path="/payout-management" element={<AdminDashboard activeTab="payout-management" />} />
                  </>
                )}
              </Routes>
            </div>
          </div>
        </Router>
      </DataContext.Provider>
    </AuthContext.Provider>
  );
}

export default App;
