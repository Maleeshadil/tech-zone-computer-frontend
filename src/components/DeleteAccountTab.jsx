import React, { useState } from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useNavigate } from 'react-router-dom';
import api from "../utils/api";

const DeleteAccountTab = () => {
  const navigate = useNavigate();
  const [confirmText, setConfirmText] = useState('');

  const handleDelete = async () => {
    if (confirmText === 'DELETE') {
      await api.delete('/auth/delete-account');

      navigate("/register");
    }
  };

  const handleCancel = () => {
    setConfirmText('');
    navigate('/' ,{})
  };

  return (
    <div className="space-y-8 backdrop-blur-lg border border-white/10 rounded-lg px-4 py-4">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#5b47fb]/50 flex items-center justify-center">
          <RiDeleteBin6Line size={22} />
        </div>
        <h2 className="text-base md:text-xl font-semibold">Delete Account</h2>
      </div>

      {/* Content */}
      <div className="flex flex-col items-center justify-center py-8 space-y-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
          <RiDeleteBin6Line size={48} />
        </div>

        <div className="text-center space-y-3 max-w-2xl">
          <h3 className="text-2xl font-semibold text-red-400">
            Warning: This action cannot be undone!
          </h3>
          <p className="text-gray-400 text-base">
            Deleting your account will permanently remove all your data,
            including:
          </p>
          <ul className="text-gray-400 text-sm space-y-2 text-left max-w-md mx-auto">
            <li>• Personal information and profile</li>
            <li>• Order history and transactions</li>
            <li>• Saved preferences and settings</li>
            <li>• All associated data</li>
          </ul>
        </div>

        {/* Confirmation Input */}
        <div className="w-full max-w-md space-y-3">
          <label className="text-sm text-gray-300">
            Type <span className="font-bold text-red-400">DELETE</span> to
            confirm:
          </label>
          <input
            type="text"
            value={confirmText}
            onChange={(e) => setConfirmText(e.target.value)}
            placeholder="Type DELETE"
            className="w-full bg-[#0a1628] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
          />
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md">
          <button
            onClick={handleCancel}
            className="flex-1 px-8 py-3 border border-white/20 text-white rounded-lg hover:bg-white/5 transition-all font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            disabled={confirmText !== "DELETE"}
            className={`flex-1 px-8 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              confirmText === "DELETE"
                ? "bg-gradient-to-r from-red-600 to-red-800 hover:from-red-700 hover:to-red-900 cursor-pointer"
                : "bg-gray-600 cursor-not-allowed opacity-50"
            }`}
          >
            <RiDeleteBin6Line size={20} />
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteAccountTab
