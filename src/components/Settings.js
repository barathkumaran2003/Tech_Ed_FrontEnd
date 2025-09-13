import React, { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { Button } from '../components/ui/button';

import './Settings.css';

const SettingsPage = () => {
  const [settings, setSettings] = useState({
    institution: {
      name: '',
      code: '',
      timezone: '',
      currency: 'INR',
    },
    academic: {
      year: '',
      semester: '',
      attendanceMethod: 'manual',
    },
    financial: {
      paymentModes: [],
      lateFeePolicy: '',
    },
    communication: {
      emailGateway: '',
      smsGateway: '',
    },
  });

  const handleInputChange = (section, field, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const saveSettings = () => {
    console.log('Saving settings:', settings);
    alert('Settings saved!');
  };

  return (
    <div className="settings-container">
      <h2>System Settings</h2>
      <Tabs defaultValue="institution" className="w-full">
        <TabsList>
          <TabsTrigger value="institution">Institution</TabsTrigger>
          <TabsTrigger value="academic">Academic</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="communication">Communication</TabsTrigger>
        </TabsList>

        <TabsContent value="institution">
          <input
            placeholder="Institution Name"
            value={settings.institution.name}
            onChange={(e) => handleInputChange('institution', 'name', e.target.value)}
          />
          <input
            placeholder="Institution Code"
            value={settings.institution.code}
            onChange={(e) => handleInputChange('institution', 'code', e.target.value)}
          />
          <input
            placeholder="Timezone"
            value={settings.institution.timezone}
            onChange={(e) => handleInputChange('institution', 'timezone', e.target.value)}
          />
          <input
            placeholder="Currency"
            value={settings.institution.currency}
            onChange={(e) => handleInputChange('institution', 'currency', e.target.value)}
          />
        </TabsContent>

        <TabsContent value="academic">
          <input
            placeholder="Academic Year"
            value={settings.academic.year}
            onChange={(e) => handleInputChange('academic', 'year', e.target.value)}
          />
          <input
            placeholder="Semester"
            value={settings.academic.semester}
            onChange={(e) => handleInputChange('academic', 'semester', e.target.value)}
          />
          <select
            value={settings.academic.attendanceMethod}
            onChange={(e) => handleInputChange('academic', 'attendanceMethod', e.target.value)}
          >
            <option value="manual">Manual</option>
            <option value="rfid">RFID</option>
            <option value="biometric">Biometric</option>
          </select>
        </TabsContent>

        <TabsContent value="financial">
          <input
            placeholder="Late Fee Policy"
            value={settings.financial.lateFeePolicy}
            onChange={(e) => handleInputChange('financial', 'lateFeePolicy', e.target.value)}
          />
        </TabsContent>

        <TabsContent value="communication">
          <input
            placeholder="Email Gateway"
            value={settings.communication.emailGateway}
            onChange={(e) => handleInputChange('communication', 'emailGateway', e.target.value)}
          />
          <input
            placeholder="SMS Gateway"
            value={settings.communication.smsGateway}
            onChange={(e) => handleInputChange('communication', 'smsGateway', e.target.value)}
          />
        </TabsContent>
      </Tabs>

      <Button className="save-btn" onClick={saveSettings}>Save All Settings</Button>
    </div>
  );
};

export default SettingsPage;