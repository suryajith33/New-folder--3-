import React, { useState, useContext, useEffect } from 'react';
import { useAuth, DataContext } from '../../App';

const RelationshipManagerDashboard = ({ activeTab = 'dashboard' }) => {
  const { user } = useAuth();
  const { mockData } = useContext(DataContext);
  const [currentTab, setCurrentTab] = useState(activeTab);
  const [selectedDistributor, setSelectedDistributor] = useState(null);

  // Get assigned distributors for this relationship manager
  const assignedDistributors = mockData.distributors.filter(
    distributor => distributor.relationshipManagerId === user.id
  );

  // Get leads for assigned distributors
  const assignedLeads = mockData.leads.filter(lead =>
    assignedDistributors.some(dist => dist.id === lead.distributorId)
  );

  // Get leads for selected distributor
  const selectedDistributorLeads = selectedDistributor 
    ? assignedLeads.filter(lead => lead.distributorId === selectedDistributor.id)
    : [];

  const renderDashboard = () => {
    const totalLeads = assignedLeads.length;
    const pendingLeads = assignedLeads.filter(lead => lead.status === 'Pending').length;
    const approvedLeads = assignedLeads.filter(lead => lead.status === 'Approved').length;
    const totalCommission = assignedDistributors.reduce((sum, dist) => sum + dist.commission, 0);

    return (
      <div className="space-y-6">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Assigned Distributors</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{assignedDistributors.length}</p>
                <p className="text-xs text-blue-600 mt-1">Under management</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Leads</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{totalLeads}</p>
                <p className="text-xs text-green-600 mt-1">All distributors</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Leads</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{pendingLeads}</p>
                <p className="text-xs text-yellow-600 mt-1">Awaiting review</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Commission</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">₹{totalCommission.toLocaleString()}</p>
                <p className="text-xs text-purple-600 mt-1">Team earnings</p>
              </div>
              <div className="p-3 bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Distributors */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Assigned Distributors</h3>
                <p className="text-gray-600 mt-1">Manage your distributor team</p>
              </div>
              <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {assignedDistributors.length} Distributors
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
                  <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Recent Activity</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-100">
                {assignedDistributors.map((distributor) => {
                  const distributorLeads = assignedLeads.filter(lead => lead.distributorId === distributor.id);
                  const recentLeads = distributorLeads.slice(0, 3);
                  
                  return (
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
                        <div className="text-sm text-gray-900">
                          {recentLeads.length > 0 ? (
                            <div className="space-y-1">
                              {recentLeads.map((lead, index) => (
                                <div key={index} className="flex items-center space-x-2">
                                  <span className={`w-2 h-2 rounded-full ${
                                    lead.status === 'Approved' ? 'bg-green-400' :
                                    lead.status === 'Rejected' ? 'bg-red-400' : 'bg-yellow-400'
                                  }`}></span>
                                  <span className="text-xs text-gray-600">{lead.customerName} - {lead.status}</span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <span className="text-xs text-gray-400">No recent activity</span>
                          )}
                        </div>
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

  const renderDistributorList = () => {
    if (selectedDistributor) {
      return (
        <div className="space-y-6">
          {/* Back to Distributor List Button */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSelectedDistributor(null)}
              className="flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Distributor List
            </button>
            <div className="text-right">
              <h2 className="text-xl font-bold text-gray-900">{selectedDistributor.name}</h2>
              <p className="text-gray-600">Lead Details</p>
            </div>
          </div>

          {/* Selected Distributor Info */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="h-16 w-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-medium">{selectedDistributor.name.charAt(0)}</span>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">{selectedDistributor.name}</h3>
                  <p className="text-sm text-gray-500">ID: #{selectedDistributor.id}</p>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mt-2 ${
                    selectedDistributor.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    <span className={`w-2 h-2 rounded-full mr-2 ${
                      selectedDistributor.status === 'Active' ? 'bg-green-400' : 'bg-red-400'
                    }`}></span>
                    {selectedDistributor.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-gray-900">{selectedDistributorLeads.length}</p>
                <p className="text-sm text-gray-600">Total Leads</p>
              </div>
            </div>
          </div>

          {/* Leads Table */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Leads Generated</h3>
                  <p className="text-gray-600 mt-1">All leads submitted by {selectedDistributor.name}</p>
                </div>
                <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                  {selectedDistributorLeads.length} Leads
                </div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-100">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Lead Details</th>
                    <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Product</th>
                    <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">KYC Docs</th>
                    <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                    <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                  {selectedDistributorLeads.length > 0 ? (
                    selectedDistributorLeads.map((lead) => (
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
                        <td className="px-8 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(lead.date).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="px-8 py-12 text-center">
                        <div className="text-gray-500">
                          <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                          </svg>
                          <p className="text-lg font-medium">No leads found</p>
                          <p className="text-sm">This distributor hasn't submitted any leads yet.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 px-8 py-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Distributor List</h3>
              <p className="text-gray-600 mt-1">Click on a distributor to view their leads</p>
            </div>
            <div className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {assignedDistributors.length} Distributors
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
                <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Recent Activity</th>
                <th className="px-8 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-100">
              {assignedDistributors.map((distributor) => {
                const distributorLeads = assignedLeads.filter(lead => lead.distributorId === distributor.id);
                const recentLeads = distributorLeads.slice(0, 3);
                
                return (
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
                      <div className="text-sm text-gray-900">
                        {recentLeads.length > 0 ? (
                          <div className="space-y-1">
                            {recentLeads.map((lead, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <span className={`w-2 h-2 rounded-full ${
                                  lead.status === 'Approved' ? 'bg-green-400' :
                                  lead.status === 'Rejected' ? 'bg-red-400' : 'bg-yellow-400'
                                }`}></span>
                                <span className="text-xs text-gray-600">{lead.customerName} - {lead.status}</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-gray-400">No recent activity</span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-4 whitespace-nowrap">
                      <button
                        onClick={() => setSelectedDistributor(distributor)}
                        className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        View Leads
                      </button>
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

  const renderPerformance = () => {
    const totalLeads = assignedLeads.length;
    const approvedLeads = assignedLeads.filter(lead => lead.status === 'Approved').length;
    const conversionRate = totalLeads > 0 ? ((approvedLeads / totalLeads) * 100).toFixed(1) : 0;

    return (
      <div className="space-y-6">
        {/* Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{conversionRate}%</div>
              <div className="text-sm text-gray-600 mt-1">Conversion Rate</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{approvedLeads}</div>
              <div className="text-sm text-gray-600 mt-1">Approved Leads</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{assignedDistributors.length}</div>
              <div className="text-sm text-gray-600 mt-1">Active Distributors</div>
            </div>
          </div>
        </div>

        {/* Distributor Performance Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Distributor Performance</h3>
          <div className="space-y-4">
            {assignedDistributors.map((distributor) => {
              const distributorLeads = assignedLeads.filter(lead => lead.distributorId === distributor.id);
              const approvedLeads = distributorLeads.filter(lead => lead.status === 'Approved').length;
              const conversionRate = distributorLeads.length > 0 ? ((approvedLeads / distributorLeads.length) * 100).toFixed(1) : 0;
              
              return (
                <div key={distributor.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">{distributor.name.charAt(0)}</span>
                    </div>
                    <div className="ml-4">
                      <p className="text-sm font-semibold text-gray-900">{distributor.name}</p>
                      <p className="text-xs text-gray-500">{distributorLeads.length} leads</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{conversionRate}%</p>
                    <p className="text-xs text-gray-500">Conversion</p>
                  </div>
                </div>
              );
            })}
          </div>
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
      case 'dashboard':
        return renderDashboard();
      case 'lead-management':
        return renderDistributorList();
      case 'performance':
        return renderPerformance();
      default:
        return renderDashboard();
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Relationship Manager Portal</h1>
        <p className="text-gray-600">Welcome back, {user.name}</p>
      </div>
      {renderContent()}
    </div>
  );
};

export default RelationshipManagerDashboard;
