import React, { useState, useEffect } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

interface TableRowData {
  id: number;
  alert: string;
  pico: string;
  light: string;
  sound: boolean;
}

interface EntitiesTableProps {
  data: EntitiesTableRowData[];
  onDataChange: (data: EntitiesTableRowData[]) => void;
}

interface AlertsTableProps {
  data: TableRowData[];
  onDataChange: (data: TableRowData[]) => void;
}

const AlertsTable: React.FC<AlertsTableProps> = ({ data, onDataChange }) => {
  const [tableData, setTableData] = useState<TableRowData[]>([]);

  useEffect(() => {
    setTableData(data || []);
  }, [data]);

  useEffect(() => {
    onDataChange(tableData);
  }, [tableData]);

  const handleInputChange = (
    id: number,
    field: keyof TableRowData,
    value: string | boolean,
  ) => {
    setTableData((prevData) =>
      prevData.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  return (
    <div className="bg-white rounded text-black p-6 flex flex-col">
      <Table>
        <TableHeader>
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
                  onChange={(e) =>
                    handleInputChange(row.id, "alert", e.target.value)
                  }
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.pico}
                  onChange={(e) =>
                    handleInputChange(row.id, "pico", e.target.value)
                  }
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.light}
                  onChange={(e) =>
                    handleInputChange(row.id, "light", e.target.value)
                  }
                />
              </TableCell>
              <TableCell>
                <Checkbox
                  checked={row.sound}
                  onCheckedChange={(checked) =>
                    handleInputChange(row.id, "sound", !!checked)
                  }
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

interface EntitiesTableRowData {
  id: number;
  types: string;
  permission: number;
}

export const EntitiesTable: React.FC<EntitiesTableProps> = ({
  data,
  onDataChange,
}) => {
  const [tableData, setTableData] = useState<EntitiesTableRowData[]>([]);

  useEffect(() => {
    setTableData(data || []);
  }, [data]);

  useEffect(() => {
    onDataChange(tableData);
  }, [tableData]);

  const handleInputChange = (
    id: number,
    field: keyof EntitiesTableRowData,
    value: string | number,
  ) => {
    setTableData((prevData) =>
      prevData.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  return (
    <div className="bg-white rounded text-black p-6 flex flex-col">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Types</TableHead>
            <TableHead>Permission</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tableData.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
                <Input
                  type="text"
                  value={row.types}
                  onChange={(e) =>
                    handleInputChange(row.id, "types", e.target.value)
                  }
                />
              </TableCell>
              <TableCell>
                <Input
                  type="number"
                  value={row.permission}
                  onChange={(e) =>
                    handleInputChange(
                      row.id,
                      "permission",
                      Number(e.target.value),
                    )
                  }
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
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

interface MapTableProps {
  data: MapTableRowData[];
  onDataChange: (data: MapTableRowData[]) => void;
}

export const MapTable: React.FC<MapTableProps> = ({ data, onDataChange }) => {
  const [tableData, setTableData] = useState<MapTableRowData[]>([]);

  useEffect(() => {
    setTableData(data || []);
  }, [data]);

  useEffect(() => {
    onDataChange(tableData);
  }, [tableData]);

  const handleInputChange = (
    id: number,
    field: keyof MapTableRowData,
    value: string,
  ) => {
    setTableData((prevData) =>
      prevData.map((row) => (row.id === id ? { ...row, [field]: value } : row)),
    );
  };

  return (
    <div className="bg-white rounded text-black p-6 flex flex-col">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Zone 1</TableHead>
            <TableHead>Zone 2</TableHead>
            <TableHead>Zone 3</TableHead>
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
                  value={row.zone1}
                  onChange={(e) =>
                    handleInputChange(row.id, "zone1", e.target.value)
                  }
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone2}
                  onChange={(e) =>
                    handleInputChange(row.id, "zone2", e.target.value)
                  }
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone3}
                  onChange={(e) =>
                    handleInputChange(row.id, "zone3", e.target.value)
                  }
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone4}
                  onChange={(e) =>
                    handleInputChange(row.id, "zone4", e.target.value)
                  }
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone5}
                  onChange={(e) =>
                    handleInputChange(row.id, "zone5", e.target.value)
                  }
                />
              </TableCell>
              <TableCell>
                <Input
                  type="text"
                  value={row.zone6}
                  onChange={(e) =>
                    handleInputChange(row.id, "zone6", e.target.value)
                  }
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
