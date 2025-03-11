import React, { useEffect, useState } from 'react';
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
  light: string;
  sound: boolean;
}

interface EditableTableProps {
    initialData: TableRowData[];
    initialDataEntities: EntitiesTableRowData[];
  }

const AlertsTable: React.FC<{ onDataChange: (data: TableRowData[]) => void }> = ({ onDataChange }) => {
  const [tableData, setTableData] = useState<TableRowData[]>([
    // Sample
    { id: 1, alert: '', pico: '', light: '', sound: false},
  ]);

  const [nextId, setNextId] = useState(2); // Start with ID 2

  const handleAddRow = () => {
    setTableData((prevData) => [
      ...prevData,
      { id: nextId, alert: '', pico: '', light: '', sound: false }, // Add new row with default values
    ]);
    setNextId((prevId) => prevId + 1); // Increment nextId
  };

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

  useEffect(() => {
    onDataChange(tableData); // Send data to parent whenever tableData changes
  }, [tableData, onDataChange]);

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
                <Input
                    type="text"
                    value={row.light}
                    onChange={(e) => handleInputChange(row.id, 'light', e.target.value)}
                />

                </TableCell>
                <TableCell>
                <Checkbox className="ml-3"
                    checked={row.sound}
                    onCheckedChange={(checked) => handleCheckboxChange(row.id, 'sound', !!checked)}
                />
                </TableCell>
            </TableRow>
            ))}
        </TableBody>
        </Table>
        <div className="flex">
          <Button onClick={handleAddRow} className="mt-2 mr-auto">Add</Button>

        </div>
    </div>
  );
};

interface EntitiesTableRowData  {
  id: number;
  types: string;
  permission: number;
}

export const EntitiesTable: React.FC<{ onDataChange: (data: EntitiesTableRowData[]) => void }> = ({ onDataChange }) => {
  const [tableData, setTableData] = useState<EntitiesTableRowData[]>([
    // Sample
    { id: 1, types: '', permission: 1},
  ]);

  const [nextId, setNextId] = useState(2); // Start with ID 2

  const handleAddRow = () => {
    setTableData((prevData) => [
      ...prevData,
      { id: nextId, types: '', permission: 1 }, // Add new row with default values
    ]);
    setNextId((prevId) => prevId + 1); // Increment nextId
  };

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

  useEffect(() => {
    onDataChange(tableData); // Send data to parent whenever tableData changes
  }, [tableData, onDataChange]);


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
        <div className="flex">
          <Button onClick={handleAddRow} className="mt-2 mr-auto">Add</Button>
        </div>
    </div>
  );
};



interface MapTableRowData {
  id: number;
  zone1: string;
  zone2: string;
  zone3: string;
  zone4: string;
  zone5: string;
  zone6: string;
}

export const MapTable: React.FC<{ onDataChange: (data: MapTableRowData[]) => void }> = ({ onDataChange }) => {
  const [tableData, setTableData] = useState<MapTableRowData[]>([
    { id: 1, zone1: '', zone2: '', zone3: '', zone4: '', zone5: '', zone6: '' }, // Initialize with empty strings
  ]);

  const handleInputChange = (
    id: number,
    field: keyof MapTableRowData,
    value: string | number | boolean
  ) => {
    setTableData((prevData) =>
      prevData.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      )
    );
  };

  useEffect(() => {
    onDataChange(tableData); // Send data to parent whenever tableData changes
  }, [tableData, onDataChange]);


  return (
    <div className="bg-white rounded text-black p-6 flex flex-col">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Zone 1</TableHead>
            <TableHead>Zone 2</TableHead>
            <TableHead>Zone 3</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tableData.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone1}
                  onChange={(e) => handleInputChange(row.id, 'zone1', e.target.value)}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone2}
                  onChange={(e) => handleInputChange(row.id, 'zone2', e.target.value)}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone3}
                  onChange={(e) => handleInputChange(row.id, 'zone3', e.target.value)}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Table className="">
        <TableHeader>
          <TableRow>
            <TableHead>Zone 4</TableHead>
            <TableHead>Zone 5</TableHead>
            <TableHead>Zone 6</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tableData.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
              <Input
                  type="text"
                  value={row.zone4}
                  onChange={(e) => handleInputChange(row.id, 'zone4', e.target.value)}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone5}
                  onChange={(e) => handleInputChange(row.id, 'zone5', e.target.value)}
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone6}
                  onChange={(e) => handleInputChange(row.id, 'zone6', e.target.value)}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};




export default AlertsTable;



