import React from 'react'

const MobileModal = ({ isOpen, onClose, title, children }) => {

    if (!isOpen) return null;

    return (
        <div className='fixed inset-0 z-[100] flex items-center justify-center p-4 md:hidden'>
            <div className='absolute inset-0 bg-black/40 backdrop-blur-sm' onClick={onClose}></div>
            <div className="relative bg-white w-full max-w-sm rounded-2xl shadow-2xl z-[110] flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="p-4 border-b flex justify-between items-center">
                    <h4 className="font-bold text-secondary">{title}</h4>
                    <button onClick={onClose} className="text-2xl text-gray cursor-pointer">&times;</button>
                </div>

                {/* Body (This is where ProfileStatus or NewOrderCard will go) */}
                <div className="p-4 overflow-y-auto no-scrollbar">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default MobileModal