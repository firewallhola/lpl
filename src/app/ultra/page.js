'use client';

import { useState, useEffect } from 'react';
import { formatDob } from '@/lib/formatDob';

export default function AdminPage() {
  const [status, setStatus] = useState(null);
  const [loadingId, setLoadingId] = useState(null);
  const [activeTab, setActiveTab] = useState('pending');
  

  const fetchStatus = async () => {
    const res = await fetch('/api/forgot/status');
    const data = await res.json();
    setStatus(data);
  };

  const approveRequest = async (id) => {
    try {
      setLoadingId(id);

      await fetch('/api/admin/approve', {
        method: 'POST',
        body: JSON.stringify({ id }),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      await fetchStatus();
    } finally {
      setLoadingId(null);
    }
  };

  const denyRequest = async (id) => {
    try {
      setLoadingId(id);

      await fetch('/api/admin/deny', {
        method: 'POST',
        body: JSON.stringify({ id }),
        headers: {
          'Content-Type': 'application/json',
        },
      });

      await fetchStatus();
    } finally {
      setLoadingId(null);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 2000);
    return () => clearInterval(interval);
  }, []);

  const isExpired = (createdAt) => {
    if (!createdAt) return false;

    const created = new Date(createdAt).getTime();
    if (Number.isNaN(created)) return false;

    const twoMinutes = 2 * 60 * 1000;
    return Date.now() - created > twoMinutes;
  };

  const pendingRequests = status?.requests?.filter(
    (req) => !req.approved && !req.denied && !isExpired(req.createdAt)
  ) || [];

  const historyRequests = status?.requests?.filter(
    (req) =>
      req.approved || req.denied || isExpired(req.createdAt)
  ) || [];

  const displayedRequests =
    activeTab === 'pending'
      ? pendingRequests
      : historyRequests;

  return (
    <main className="min-h-screen bg-[#f6f6f7] text-[#4b5563] [font-family:Inter,sans-serif] overflow-x-hidden">
      {/* Header */}
      <div className="w-full bg-[#fbfbfc] border-b border-[#e6e8ee] px-4 md:px-8 lg:px-10 h-[74px] flex items-center justify-between">
        <div className="flex items-center gap-[14px] min-w-0">
          <div className="flex items-center gap-[10px] shrink-0">
            <div className="w-[31px] h-[31px] border-[2.2px] border-[#4f46ff] rounded-full flex items-center justify-center">
              <div className="w-3 h-3 border-2 border-[#4f46ff] rounded-sm rotate-45" />
            </div>
            <h1 className="text-[18px] md:text-[19px] font-[650] tracking-[-0.02em] text-[#111827] leading-none">
              Contorl K
            </h1>
          </div>
          <span className="hidden sm:block text-[17px] md:text-[18px] text-[#6b7280] font-[400] tracking-[-0.01em]">
            Login approvals
          </span>
        </div>

        <button className="border border-[#d3d6de] rounded-[14px] px-4 md:px-6 h-[56px] text-[16px] md:text-[17px] font-[500] text-[#374151] bg-[#fafafa] hover:bg-[#f5f5f5] transition flex items-center gap-2 shadow-[0_0_0_1px_rgba(0,0,0,0.01)]">
          ← Back
        </button>
      </div>

      <div className="max-w-[1280px] mx-auto pt-8 md:pt-14 px-4 sm:px-8 md:px-10 lg:px-12">
        {/* Tabs */}
        <div className="border-b border-[#e5e7eb] flex gap-6 md:gap-12 overflow-x-auto text-[16px] md:text-[18px] text-[#6b7280] whitespace-nowrap scrollbar-hide">
         
          <button className="pb-[18px] border-b-[3px] border-[#4f46ff] text-[#4f46ff] font-[500]">
       LPL Finacial
          </button>
         
        </div>

        {/* Switch Buttons */}
        <div className="flex flex-wrap gap-3 mt-8 md:mt-9 mb-8 md:mb-10">
          <button
            onClick={() => setActiveTab('pending')}
            className={`px-5 md:px-7 h-[52px] rounded-[14px] text-[16px] md:text-[17px] font-[500] transition ${
              activeTab === 'pending'
                ? 'bg-[#4f46ff] text-white shadow-sm'
                : 'bg-[#ececef] text-[#374151]'
            }`}
          >
            Pending ({pendingRequests.length})
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-5 md:px-7 h-[52px] rounded-[14px] text-[16px] md:text-[17px] font-[500] transition ${
              activeTab === 'history'
                ? 'bg-[#4f46ff] text-white shadow-sm'
                : 'bg-[#ececef] text-[#374151]'
            }`}
          >
            History ({historyRequests.length})
          </button>
        </div>

        <p className="text-[16px] md:text-[18px] text-[#697386] mb-8 md:mb-10 leading-[1.45]">
          Approve to send the user to the OTP step, or deny to show an error.
        </p>

        {/* Requests */}
        <div className="space-y-6 pb-10">
          {displayedRequests.length ? (
            displayedRequests.map((req) => (
              <div
                key={req.id}
                className="bg-[#fafafa] border border-[#d7dae2] rounded-[16px] px-5 md:px-7 py-5 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <div>
                  <p className="text-[#4f46ff] text-[15px] md:text-[16px] font-[500] mb-2">
                LPL Finacial
                  </p>

                  <p className="text-[18px] md:text-[19px] text-[#111827] mb-[6px] leading-tight">
                    <span className="font-semibold">User ID:</span>{' '}
                    {req.ssn || savedUserId || '****2222'}
                  </p>

                  <p className="text-[15px] md:text-[16px] text-[#4b5563] mb-[4px]">
                    DOB: {formatDob(req.dob) || 'N/A'}
                  </p>

                  <p className="text-[15px] md:text-[16px] text-[#697386] mb-[4px]">
                    Method: Text (Forgot User ID or Password)
                  </p>

                  <p className="text-[14px] md:text-[15px] text-[#98a2b3] mt-[6px]">
                    {req.createdAt ? new Date(req.createdAt).toLocaleString() : 'N/A'}
                  </p>
                </div>

                <div className="flex flex-col md:items-end gap-3 w-full md:w-auto">
                  <span
                    className={`text-[16px] md:text-[17px] font-[500] ${
                      activeTab === 'history'
                        ? req.approved
                          ? 'text-green-600'
                          : req.denied
                          ? 'text-red-500'
                          : 'text-orange-500'
                        : 'text-orange-500'
                    }`}
                  >
                    {activeTab === 'history'
                      ? req.approved
                        ? 'Approved'
                        : req.denied
                        ? 'Denied'
                        : 'Expired'
                      : 'Pending'}
                  </span>

                  {activeTab === 'pending' && (
                    <div className="flex gap-3">
                      <button
                        onClick={() => approveRequest(req.id)}
                        className="px-5 h-[42px] rounded-[12px] bg-[#4f46ff] text-white text-[14px] font-[500] hover:opacity-90"
                        disabled={loadingId === req.id}
                      >
                        {loadingId === req.id ? 'Approving...' : 'Approve'}
                      </button>

                      <button
                        onClick={() => denyRequest(req.id)}
                        disabled={loadingId === req.id}
                        className="px-5 h-[42px] rounded-[12px] bg-[#ef4444] text-white text-[14px] font-[500] hover:opacity-90 disabled:opacity-60"
                      >
                        {loadingId === req.id ? 'Denying...' : 'Deny'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-center h-[320px] md:h-[420px] text-[20px] md:text-[22px] text-[#6b7280] text-center px-6">
              {activeTab === 'pending'
                ? 'No pending login requests.'
                : 'No request history.'}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}