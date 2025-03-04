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
  }

const EntitiesTable: React.FC = () => {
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
    <div className="bg-white rounded text-black p-2 flex flex-col">
        <Table>
        <TableHeader className="p-4">
            <TableRow>
            <TableHead>Alert</TableHead>
            <TableHead>Pico</TableHead>
            <TableHead>Light</TableHead>
            <TableHead>Sound</TableHead>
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


export default EntitiesTable;
