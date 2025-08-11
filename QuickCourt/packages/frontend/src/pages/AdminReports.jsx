import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminReports = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    reportType: '',
    status: '',
    dateRange: ''
  });

  // Mock data - replace with actual data from your backend
  const reports = [
    {
      id: '#12345',
      type: 'User',
      reportedBy: 'Ethan Harper (ethan.harper@email.com)',
      reportedEntity: 'Facility: The Grand Hotel',
      reason: 'Inappropriate content',
      status: 'in_progress'
    },
    {
      id: '#12346',
      type: 'Facility',
      reportedBy: 'Olivia Bennett (olivia.bennett@email.com)',
      reportedEntity: 'User: Liam Carter',
      reason: 'Harassment',
      status: 'pending'
    },
    {
      id: '#12347',
      type: 'Other',
      reportedBy: 'System Generated',
      reportedEntity: 'Facility: The Cozy Cafe',
      reason: 'Spam',
      status: 'resolved'
    }
  ];

  const stats = {
    totalReports: 250,
    pendingActions: 35,
    resolvedCases: 215
  };

  const handleCreateReport = () => {
    // Handle creating new report
    console.log('Create new report');
  };

  const handleReportAction = (reportId, action) => {
    // Handle report actions (view, approve, dismiss)
    console.log(`Report ${reportId} action: ${action}`);
  };

  const handleViewFullReport = () => {
    // Handle viewing full report
    console.log('View full report');
  };

  return (
    <div className="gap-1 px-6 flex flex-1 justify-center py-5">
      <div className="layout-content-container flex flex-col max-w-[920px] flex-1">
        <div className="flex flex-wrap justify-between gap-3 p-4">
          <div className="flex min-w-72 flex-col gap-3">
            <p className="text-[#101817] tracking-light text-[32px] font-bold leading-tight">
              Reports & Moderation
            </p>
            <p className="text-[#5c8a83] text-sm font-normal leading-normal">
              Manage user and facility reports, ensuring a safe and compliant platform.
            </p>
          </div>
          <button
            onClick={handleCreateReport}
            className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 bg-[#2b403d] text-white text-sm font-medium leading-normal"
          >
            <span className="truncate">Create Report</span>
          </button>
        </div>

        <div className="px-4 py-3">
          <label className="flex flex-col min-w-40 h-12 w-full">
            <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
              <div className="text-[#5c8a83] flex border-none bg-[#2b403d] items-center justify-center pl-4 rounded-l-lg border-r-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z" />
                </svg>
              </div>
              <input
                placeholder="Search by ID, name, or keyword"
                className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#101817] focus:outline-0 focus:ring-0 border-none bg-[#2b403d] focus:border-none h-full placeholder:text-[#5c8a83] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </label>
        </div>

        <div className="flex gap-3 p-3 flex-wrap pr-4">
          {['Report Type', 'Status', 'Date Range'].map((filter) => (
            <button
              key={filter}
              className="flex h-8 shrink-0 items-center justify-center gap-x-2 rounded-lg bg-[#2b403d] pl-4 pr-2"
            >
              <p className="text-[#101817] text-sm font-medium leading-normal">{filter}</p>
              <div className="text-[#101817]">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z" />
                </svg>
              </div>
            </button>
          ))}
        </div>

        <div className="px-4 py-3">
          <div className="flex overflow-hidden rounded-lg border border-[#3d5c57] bg-[#141f1d]">
            <table className="flex-1">
              <thead>
                <tr className="bg-[#1f2e2c]">
                  <th className="px-4 py-3 text-left text-[#101817] w-[400px] text-sm font-medium leading-normal">Report ID</th>
                  <th className="px-4 py-3 text-left text-[#101817] w-[400px] text-sm font-medium leading-normal">Report Type</th>
                  <th className="px-4 py-3 text-left text-[#101817] w-[400px] text-sm font-medium leading-normal">Reported By</th>
                  <th className="px-4 py-3 text-left text-[#101817] w-[400px] text-sm font-medium leading-normal">Reported Entity</th>
                  <th className="px-4 py-3 text-left text-[#101817] w-[400px] text-sm font-medium leading-normal">Reason</th>
                  <th className="px-4 py-3 text-left text-[#101817] w-60 text-sm font-medium leading-normal">Status</th>
                  <th className="px-4 py-3 text-left text-[#101817] w-60 text-[#5c8a83] text-sm font-medium leading-normal">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((report) => (
                  <tr key={report.id} className="border-t border-t-[#3d5c57]">
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#101817] text-sm font-normal leading-normal">
                      {report.id}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#5c8a83] text-sm font-normal leading-normal">
                      {report.type}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#5c8a83] text-sm font-normal leading-normal">
                      {report.reportedBy}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#5c8a83] text-sm font-normal leading-normal">
                      {report.reportedEntity}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-[400px] text-[#5c8a83] text-sm font-normal leading-normal">
                      {report.reason}
                    </td>
                    <td className="h-[72px] px-4 py-2 w-60 text-sm font-normal leading-normal">
                      <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 bg-[#2b403d] text-[#101817] text-sm font-medium leading-normal w-full">
                        <span className="truncate capitalize">{report.status.replace('_', ' ')}</span>
                      </button>
                    </td>
                    <td className="h-[72px] px-4 py-2 w-60 text-[#5c8a83] text-sm font-bold leading-normal tracking-[0.015em]">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleReportAction(report.id, 'view')}
                          className="text-[#5c8a83] hover:text-[#101817]"
                        >
                          View
                        </button>
                        <span>|</span>
                        <button
                          onClick={() => handleReportAction(report.id, 'approve')}
                          className="text-[#5c8a83] hover:text-[#101817]"
                        >
                          Approve
                        </button>
                        <span>|</span>
                        <button
                          onClick={() => handleReportAction(report.id, 'dismiss')}
                          className="text-[#5c8a83] hover:text-[#101817]"
                        >
                          Dismiss
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex items-center justify-center p-4">
          <button className="flex size-10 items-center justify-center">
            <div className="text-[#101817]">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
                <path d="M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z" />
              </svg>
            </div>
          </button>
          {[1, 2, 3, 4, 5].map((page) => (
            <button
              key={page}
              className={`text-sm ${
                page === 1
                  ? 'font-bold bg-[#2b403d]'
                  : 'font-normal'
              } leading-normal flex size-10 items-center justify-center text-[#101817] rounded-full`}
            >
              {page}
            </button>
          ))}
          <button className="flex size-10 items-center justify-center">
            <div className="text-[#101817]">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
                <path d="M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      <div className="layout-content-container flex flex-col w-[360px]">
        <div className="p-4">
          <div className="flex items-stretch justify-between gap-4 rounded-lg">
            <div className="flex flex-[2_2_0px] flex-col gap-4">
              <div className="flex flex-col gap-1">
                <p className="text-[#101817] text-base font-bold leading-tight">Quick Stats</p>
                <p className="text-[#5c8a83] text-sm font-normal leading-normal">
                  Overview of reports and moderation actions.
                </p>
              </div>
              <button
                onClick={handleViewFullReport}
                className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-8 px-4 flex-row-reverse bg-[#2b403d] text-[#101817] text-sm font-medium leading-normal w-fit"
              >
                <span className="truncate">View Full Report</span>
              </button>
            </div>
            <div
              className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-lg flex-1"
              style={{
                backgroundImage: `url("https://example.com/stats-bg.jpg")`
              }}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-4 p-4">
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 bg-[#2b403d]">
            <p className="text-[#101817] text-base font-medium leading-normal">Total Reports</p>
            <p className="text-[#101817] tracking-light text-2xl font-bold leading-tight">
              {stats.totalReports}
            </p>
          </div>
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 bg-[#2b403d]">
            <p className="text-[#101817] text-base font-medium leading-normal">Pending Actions</p>
            <p className="text-[#101817] tracking-light text-2xl font-bold leading-tight">
              {stats.pendingActions}
            </p>
          </div>
          <div className="flex min-w-[158px] flex-1 flex-col gap-2 rounded-lg p-6 bg-[#2b403d]">
            <p className="text-[#101817] text-base font-medium leading-normal">Resolved Cases</p>
            <p className="text-[#101817] tracking-light text-2xl font-bold leading-tight">
              {stats.resolvedCases}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;