import React from 'react';
import { X, Clock } from 'lucide-react';
import { TimeTrackerForm } from './TimeTrackerForm';
import { IRegistroTiempo } from '../../types';

interface TimeRecordModalProps {
    isOpen: boolean;
    onClose: () => void;
    record: IRegistroTiempo | null;
}

export const TimeRecordModal: React.FC<TimeRecordModalProps> = ({ isOpen, onClose, record }) => {
    if (!isOpen || !record) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            <div className="relative bg-white rounded-xl shadow-card-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in duration-200">
                <div className="sticky top-0 bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between rounded-t-xl z-10">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-lg bg-accent-100 flex items-center justify-center">
                            <Clock className="w-6 h-6 text-accent-700" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-neutral-900">Editar Registro</h2>
                            <p className="text-sm text-neutral-500">
                                {new Date(record.fecha).toLocaleDateString()}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-colors"
                    >
                        <X className="w-5 h-5" strokeWidth={2} />
                    </button>
                </div>

                <div className="p-6">
                    <TimeTrackerForm
                        editingRecord={record}
                        onCancelEdit={onClose}
                        isModal={true}
                    />
                </div>
            </div>
        </div>
    );
};
