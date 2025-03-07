import React, { useState } from 'react';
import {
    Table,
    TableHeader,
    TableBody,
    TableHead,
    TableRow,
    TableCell,
  } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';


interface TableRowData  {
  id: number;
  alert: string;
  pico: string;
  light: boolean;
  sound: number;
}

interface EditableTableProps {
    initialData: TableRowData[];
    initialDataEntities: EntitiesTableRowData[];
  }

const AlertsTable: React.FC = () => {
  const [tableData, setTableData] = useState<TableRowData[]>([
    // Sample
    { id: 1, alert: 'fire', pico: '1', light: true, sound: 0},
    { id: 2, alert: 'flood', pico: '2', light: false, sound: 50},
    
  ]);

  const handleInputChange = (
    id: number,
    field: keyof TableRowData,
    value: string | boolean
  ) => {
    setTableData((prevData) =>
      prevData.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  const handleCheckboxChange = (
    id: number,
    field: keyof TableRowData,
    checked: boolean
  ) => {
    setTableData((prevData) =>
      prevData.map((row) =>
        row.id === id ? { ...row, [field]: checked } : row
      )
    );
  };

  const handleSave = async () => {
    try {
      // Send datat to backend
      const response = await fetch('/api/saveData', {
      });
  
      if (response.ok) {
        console.log('Data saved');
      } else {
        console.error('Failed to save data');
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  return (
    <div className="bg-white rounded text-black p-6 flex flex-col">
        <Table>
        <TableHeader className="p-4">
            <TableRow>
            <TableHead>Alert</TableHead>
            <TableHead>Pico</TableHead>
            <TableHead>Light</TableHead>
            <TableHead>Sound</TableHead>
            <TableHead></TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
            {tableData.map((row) => (
            <TableRow key={row.id}>
                <TableCell>
                <Input
                    type="text"
                    value={row.alert}
                    onChange={(e) => handleInputChange(row.id, 'alert', e.target.value)}
                />
                </TableCell>
                <TableCell>
                <Input
                    type="text"
                    value={row.pico}
                    onChange={(e) => handleInputChange(row.id, 'pico', e.target.value)}
                />
                </TableCell>
                <TableCell>
                <Checkbox
                    checked={row.light}
                    onCheckedChange={(checked) => handleCheckboxChange(row.id, 'light', !!checked)}
                />
                </TableCell>
                <TableCell>
                <Input
                    type="text"
                    value={row.sound}
                    onChange={(e) => handleInputChange(row.id, 'sound', e.target.value)}
                />
                </TableCell>
            </TableRow>
            ))}
        </TableBody>
        </Table>
        <Button className="self-end mt-2" onClick={handleSave}>Save Changes</Button>
    </div>
  );
};

interface EntitiesTableRowData  {
  id: number;
  types: string;
  permission: number;
}

export const EntitiesTable: React.FC = () => {
  const [tableData, setTableData] = useState<EntitiesTableRowData[]>([
    // Sample
    { id: 1, types: 'Visitor', permission: 1},
    { id: 2, types: 'Staff', permission: 2},
    
  ]);

  const handleInputChange = (
    id: number,
    field: keyof EntitiesTableRowData,
    value: string | boolean
  ) => {
    setTableData((prevData) =>
      prevData.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  const handleSave = async () => {
    try {
      // Send datat to backend
      const response = await fetch('/api/saveData', {
      });
  
      if (response.ok) {
        console.log('Data saved');
      } else {
        console.error('Failed to save data');
      }
    } catch (error) {
      console.error('Error saving data:', error);
    }
  };

  return (
    <div className="bg-white rounded text-black p-6 flex flex-col">
        <Table>
        <TableHeader className="">
            <TableRow>
            <TableHead>Types</TableHead>
            <TableHead>Permission</TableHead>
            <TableHead></TableHead>
            </TableRow>
        </TableHeader>
        <TableBody>
            {tableData.map((row) => (
            <TableRow key={row.id}>
                <TableCell>
                <Input
                    type="text"
                    value={row.types}
                    onChange={(e) => handleInputChange(row.id, 'types', e.target.value)}
                />
                </TableCell>
                <TableCell>
                <Input
                    type="number"
                    value={row.permission}
                    onChange={(e) => handleInputChange(row.id, 'permission', e.target.value)}
                />
                </TableCell>
            </TableRow>
            ))}
        </TableBody>
        </Table>
        <Button className="self-end mt-2" onClick={handleSave}>Save Changes</Button>
    </div>
  );
};

export default AlertsTable;
