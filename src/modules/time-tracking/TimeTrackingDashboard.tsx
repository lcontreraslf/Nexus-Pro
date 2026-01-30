import React, { useState } from 'react';
import { TimeTrackerForm } from './TimeTrackerForm';
import { TimeRecordsGrid } from './TimeRecordsGrid';
import { TimeRecordModal } from './TimeRecordModal';
import { IRegistroTiempo } from '../../types';

export const TimeTrackingDashboard: React.FC = () => {
  const [editingRecord, setEditingRecord] = useState<IRegistroTiempo | null>(null);

  const handleEdit = (record: IRegistroTiempo) => {
    setEditingRecord(record);
  };

  const handleCancelEdit = () => {
    setEditingRecord(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Control Horario</h1>
        <p className="text-base text-neutral-600">
          Registra y gestiona el tiempo dedicado a cada empresa y tipo de negocio
        </p>
      </div>

      <TimeTrackerForm />

      <TimeRecordsGrid onEdit={handleEdit} />

      <TimeRecordModal
        isOpen={!!editingRecord}
        onClose={handleCancelEdit}
        record={editingRecord}
      />
    </div>
  );
};
