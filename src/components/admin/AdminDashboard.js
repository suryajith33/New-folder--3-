import React, { useState, useContext, useEffect } from 'react';
import { useAuth, DataContext } from '../../App';

const AdminDashboard = ({ activeTab = 'distributor-management' }) => {
  const { user } = useAuth();
  const { mockData, updateMockData } = useContext(DataContext);
  const [currentTab, setCurrentTab] = useState(activeTab);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newDistributor, setNewDistributor] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'Active'
  });
  const [showAddRMForm, setShowAddRMForm] = useState(false);
  const [newRelationshipManager, setNewRelationshipManager] = useState({
    name: '',
    email: '',
    phone: '',
    status: 'Active'
  });

  const renderDistributorManagement = () => {

    const handleStatusToggle = (distributorId) => {
      const updatedDistributors = mockData.distributors.map(dist => 
        dist.id === distributorId 
          ? { ...dist, status: dist.status === 'Active' ? 'Inactive' : 'Active' }
          : dist
      );
      updateMockData('distributors', updatedDistributors);
    };

    const handleAddDistributor = (e) => {
      e.preventDefault();
      
      // Find the relationship manager with the least assigned distributors
      const activeRMs = mockData.relationshipManagers.filter(rm => rm.status === 'Active');
      let selectedRM = null;
      
      if (activeRMs.length > 0) {
        // Sort by number of assigned distributors (ascending)
        activeRMs.sort((a, b) => a.assignedDistributors.length - b.assignedDistributors.length);
        selectedRM = activeRMs[0];
      }
      
      const distributor = {
        id: mockData.distributors.length + 1,
        name: newDistributor.name,
        email: newDistributor.email,
        phone: newDistributor.phone,
        status: newDistributor.status,
        leads: 0,
        commission: 0,
        relationshipManagerId: selectedRM ? selectedRM.id : null
      };
      
      // Update distributors
      const updatedDistributors = [...mockData.distributors, distributor];
      updateMockData('distributors', updatedDistributors);
      
      // Update relationship manager's assigned distributors
      if (selectedRM) {
        const updatedRMs = mockData.relationshipManagers.map(rm => 
          rm.id === selectedRM.id 
            ? { ...rm, assignedDistributors: [...rm.assignedDistributors, distributor.id] }
            : rm
        );
        updateMockData('relationshipManagers', updatedRMs);
      }
      
      setNewDistributor({ name: '', email: '', phone: '', status: 'Active' });
      setShowAddForm(false);
      
      // Show success message
      const successMessage = document.createElement('div');
      successMessage.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300';
      successMessage.innerHTML = `
        <div class="flex items-center">
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
          </svg>
          Distributor added successfully${selectedRM ? ` and assigned to ${selectedRM.name}` : ''}!
        </div>
      `;
      document.body.appendChild(successMessage);
      setTimeout(() => {
        successMessage.remove();
      }, 3000);
    };

    return (
      <div className="space-y-6">
        {/* Add New Distributor Form */}
        {showAddForm && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-white">Add New Distributor</h3>
                    <p className="text-blue-100">Create a new distributor account</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAddForm(false)}
                  className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <form onSubmit={handleAddDistributor} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="distributorName" className="block text-sm font-semibold text-gray-700">
                    Distributor Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      id="distributorName"
                      required
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter distributor name"
                      value={newDistributor.name}
                      onChange={(e) => setNewDistributor({...newDistributor, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="distributorEmail" className="block text-sm font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      id="distributorEmail"
                      required
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter email address"
                      value={newDistributor.email}
                      onChange={(e) => setNewDistributor({...newDistributor, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="distributorPhone" className="block text-sm font-semibold text-gray-700">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <input
                      type="tel"
                      id="distributorPhone"
                      required
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter phone number"
                      value={newDistributor.phone}
                      onChange={(e) => setNewDistributor({...newDistributor, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="distributorStatus" className="block text-sm font-semibold text-gray-700">
                    Status
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <select
                      id="distributorStatus"
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none bg-white"
                      value={newDistributor.status}
                      onChange={(e) => setNewDistributor({...newDistributor, status: e.target.value})}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-blue-400 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="text-sm font-medium text-blue-800">Distributor Account Info</h4>
                    <p className="text-sm text-blue-700 mt-1">
                      The new distributor will be able to log in using their email address. Initial login credentials will be sent to their email.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add Distributor
                  </div>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Distributors List */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Distributor Management</h3>
                <p className="text-gray-600 mt-1">Manage distributor accounts and performance</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {mockData.distributors.length} Distributors
                </div>
                <button
                  onClick={() => setShowAddForm(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Add New</span>
                </button>
              </div>
            </div>
          </div>
                  <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Distributor</th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Performance</th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {mockData.distributors.map((distributor) => (
                  <tr key={distributor.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-8 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-medium">{distributor.name.charAt(0)}</span>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-semibold text-gray-900">{distributor.name}</p>
                          <p className="text-xs text-gray-500">ID: #{distributor.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        distributor.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        <span className={`w-2 h-2 rounded-full mr-2 ${
                          distributor.status === 'Active' ? 'bg-green-400' : 'bg-red-400'
                        }`}></span>
                        {distributor.status}
                      </span>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Leads:</span>
                          <span className="font-medium text-gray-900">{distributor.leads}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Commission:</span>
                          <span className="font-medium text-green-600">₹{distributor.commission.toLocaleString()}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap">
                      <button
                        onClick={() => handleStatusToggle(distributor.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                          distributor.status === 'Active'
                            ? 'bg-red-100 text-red-800 hover:bg-red-200 hover:shadow-md'
                            : 'bg-green-100 text-green-800 hover:bg-green-200 hover:shadow-md'
                        }`}
                      >
                        {distributor.status === 'Active' ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const handleAddRelationshipManager = (e) => {
    e.preventDefault();
    const relationshipManager = {
      id: mockData.relationshipManagers.length + 1,
      name: newRelationshipManager.name,
      email: newRelationshipManager.email,
      phone: newRelationshipManager.phone,
      status: newRelationshipManager.status,
      assignedDistributors: []
    };
    
    updateMockData('relationshipManagers', [...mockData.relationshipManagers, relationshipManager]);
    setNewRelationshipManager({ name: '', email: '', phone: '', status: 'Active' });
    setShowAddRMForm(false);
    
    // Show success message
    const successMessage = document.createElement('div');
    successMessage.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300';
    successMessage.innerHTML = `
      <div class="flex items-center">
        <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
        </svg>
        Relationship Manager added successfully!
      </div>
    `;
    document.body.appendChild(successMessage);
    setTimeout(() => {
      successMessage.remove();
    }, 3000);
  };

  const renderLeadOversight = () => {
    const handleStatusChange = (leadId, newStatus) => {
      const updatedLeads = mockData.leads.map(lead => 
        lead.id === leadId ? { ...lead, status: newStatus } : lead
      );
      updateMockData('leads', updatedLeads);
    };

    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Lead Oversight</h3>
              <p className="text-gray-600 mt-1">Review and manage all lead submissions</p>
            </div>
            <div className="flex items-center space-x-2">
              <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {mockData.leads.length} Total Leads
              </div>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-100">
            <thead className="bg-gray-50">
              <tr>
                                 <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Lead Details</th>
                 <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Distributor</th>
                 <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Product</th>
                 <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">KYC Docs</th>
                 <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                 <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {mockData.leads.map((lead) => {
                const distributor = mockData.distributors.find(d => d.id === lead.distributorId);
                return (
                  <tr key={lead.id} className="hover:bg-gray-50 transition-colors duration-200">
                    <td className="px-8 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-medium">{lead.customerName.charAt(0)}</span>
                        </div>
                        <div className="ml-4">
                          <p className="text-sm font-semibold text-gray-900">{lead.customerName}</p>
                          <p className="text-xs text-gray-500">Lead #{lead.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs font-medium">{distributor?.name?.charAt(0) || '?'}</span>
                        </div>
                        <span className="ml-2 text-sm text-gray-900">{distributor?.name || 'Unknown'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                        {lead.productType}
                      </span>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {lead.kycDocuments && lead.kycDocuments.length > 0 ? (
                          <div className="space-y-1">
                            {lead.kycDocuments.map((doc, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <span className="text-green-600">✓</span>
                                <span className="text-xs text-gray-600">{doc.documentType}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">No documents</span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                        lead.status === 'Approved' ? 'bg-green-100 text-green-800' :
                        lead.status === 'Rejected' ? 'bg-red-100 text-red-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        <span className={`w-2 h-2 rounded-full mr-2 ${
                          lead.status === 'Approved' ? 'bg-green-400' :
                          lead.status === 'Rejected' ? 'bg-red-400' :
                          'bg-yellow-400'
                        }`}></span>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap">
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        className="border-gray-300 rounded-lg text-sm focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm"
                      >
                        <option value="Pending">Pending</option>
                        <option value="Approved">Approved</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderRelationshipManagerManagement = () => {
    const handleRMStatusToggle = (rmId) => {
      const updatedRMs = mockData.relationshipManagers.map(rm => 
        rm.id === rmId 
          ? { ...rm, status: rm.status === 'Active' ? 'Inactive' : 'Active' }
          : rm
      );
      updateMockData('relationshipManagers', updatedRMs);
    };

    return (
      <div className="space-y-6">
        {/* Add New Relationship Manager Form */}
        {showAddRMForm && (
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 px-8 py-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-xl font-bold text-white">Add New Relationship Manager</h3>
                    <p className="text-green-100">Create a new relationship manager account</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAddRMForm(false)}
                  className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <form onSubmit={handleAddRelationshipManager} className="p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="rmName" className="block text-sm font-semibold text-gray-700">
                    Manager Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      id="rmName"
                      required
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter manager name"
                      value={newRelationshipManager.name}
                      onChange={(e) => setNewRelationshipManager({...newRelationshipManager, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="rmEmail" className="block text-sm font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <input
                      type="email"
                      id="rmEmail"
                      required
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter email address"
                      value={newRelationshipManager.email}
                      onChange={(e) => setNewRelationshipManager({...newRelationshipManager, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="rmPhone" className="block text-sm font-semibold text-gray-700">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <input
                      type="tel"
                      id="rmPhone"
                      required
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter phone number"
                      value={newRelationshipManager.phone}
                      onChange={(e) => setNewRelationshipManager({...newRelationshipManager, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="rmStatus" className="block text-sm font-semibold text-gray-700">
                    Status
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <select
                      id="rmStatus"
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all duration-200 appearance-none bg-white"
                      value={newRelationshipManager.status}
                      onChange={(e) => setNewRelationshipManager({...newRelationshipManager, status: e.target.value})}
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start">
                  <svg className="h-5 w-5 text-green-400 mt-0.5 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <h4 className="text-sm font-medium text-green-800">Relationship Manager Account Info</h4>
                    <p className="text-sm text-green-700 mt-1">
                      The new relationship manager will be able to log in using their email address. Initial login credentials will be sent to their email.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => setShowAddRMForm(false)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-medium hover:from-green-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 transform hover:scale-105 shadow-lg"
                >
                  <div className="flex items-center">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    Add Relationship Manager
                  </div>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Relationship Managers List */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Relationship Manager Management</h3>
                <p className="text-gray-600 mt-1">Manage relationship manager accounts and assignments</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                  {mockData.relationshipManagers.length} Managers
                </div>
                <button
                  onClick={() => setShowAddRMForm(true)}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>Add New</span>
                </button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Manager</th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Assigned Distributors</th>
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {mockData.relationshipManagers.map((rm) => {
                  const assignedDistributors = mockData.distributors.filter(dist => 
                    dist.relationshipManagerId === rm.id
                  );
                  
                  return (
                    <tr key={rm.id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-8 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="h-10 w-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-medium">{rm.name.charAt(0)}</span>
                          </div>
                          <div className="ml-4">
                            <p className="text-sm font-semibold text-gray-900">{rm.name}</p>
                            <p className="text-xs text-gray-500">ID: #{rm.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${
                          rm.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          <span className={`w-2 h-2 rounded-full mr-2 ${
                            rm.status === 'Active' ? 'bg-green-400' : 'bg-red-400'
                          }`}></span>
                          {rm.status}
                        </span>
                      </td>
                      <td className="px-8 py-4 whitespace-nowrap">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">Count:</span>
                            <span className="font-medium text-gray-900">{assignedDistributors.length}</span>
                          </div>
                          <div className="text-xs text-gray-500">
                            {assignedDistributors.length > 0 ? (
                              assignedDistributors.map(dist => dist.name).join(', ')
                            ) : (
                              'No distributors assigned'
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-4 whitespace-nowrap">
                        <button
                          onClick={() => handleRMStatusToggle(rm.id)}
                          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                            rm.status === 'Active'
                              ? 'bg-red-100 text-red-800 hover:bg-red-200 hover:shadow-md'
                              : 'bg-green-100 text-green-800 hover:bg-green-200 hover:shadow-md'
                          }`}
                        >
                          {rm.status === 'Active' ? 'Deactivate' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  const renderProductCatalog = () => {
    const handleCommissionChange = (productId, newRate) => {
      const updatedProducts = mockData.products.map(product => 
        product.id === productId ? { ...product, commissionRate: parseFloat(newRate) } : product
      );
      updateMockData('products', updatedProducts);
    };

    return (
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Product Catalog</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Commission Rate (%)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockData.products.map((product) => (
                <tr key={product.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{product.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      value={product.commissionRate}
                      onChange={(e) => handleCommissionChange(product.id, e.target.value)}
                      className="border-gray-300 rounded-md text-sm w-20 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className="text-green-600">✓ Updated</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderPayoutManagement = () => {
    return (
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">Payout Management</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Payout ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Distributor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {mockData.payouts.map((payout) => (
                <tr key={payout.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{payout.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{payout.distributorName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">₹{payout.amount.toLocaleString()}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payout.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                      Completed
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  // Update currentTab when activeTab prop changes
  useEffect(() => {
    setCurrentTab(activeTab);
  }, [activeTab]);

  const renderContent = () => {
    switch (currentTab) {
      case 'distributor-management':
        return renderDistributorManagement();
      case 'relationship-manager-management':
        return renderRelationshipManagerManagement();
      case 'lead-oversight':
        return renderLeadOversight();
      case 'product-catalog':
        return renderProductCatalog();
      case 'payout-management':
        return renderPayoutManagement();
      default:
        return renderDistributorManagement();
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Admin Portal</h1>
        <p className="text-gray-600">Manage distributors, leads, and platform settings</p>
      </div>
      {renderContent()}
    </div>
  );
};

export default AdminDashboard;
