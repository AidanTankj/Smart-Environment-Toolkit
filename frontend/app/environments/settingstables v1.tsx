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
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, Form } from 'react-hook-form';
import { z } from 'zod';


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
          <Button className="mt-2 mr-auto">Add</Button>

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
          <Button className="mt-2 mr-auto">Add</Button>
        </div>
    </div>
  );
};


const mapSchema = z.object({
  zone1: z.string().min(1, {
    message: "Zone name is compulsory",
  }),
  zone2: z.string().min(1, {
    message: "Zone name is compulsory",
  }),
  zone3: z.string().min(1, {
    message: "Zone name is compulsory",
  }),
  zone4: z.string().min(1, {
    message: "Zone name is compulsory",
  }),
  zone5: z.string().min(1, {
    message: "Zone name is compulsory",
  }),
  zone6: z.string().min(1, {
    message: "Zone name is compulsory",
  }),
});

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


  const form = useForm<z.infer<typeof mapSchema>>({
    resolver: zodResolver(mapSchema),
    defaultValues: {
      zone1: "",
      zone2: "",
      zone3: "",
      zone4: "",
      zone5: "",
      zone6: "",
    },
  });

  async function onSubmit(values: z.infer<typeof mapSchema>) {
  
  }


  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="bg-white rounded text-black p-6 flex flex-col">
          <Table>
            <TableHeader>
              <TableRow>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <FormField
                      control={form.control}
                      name="zone1"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Zone 1</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Enter your zone 1"
                              {...field}
                              value={field.value || ""}
                              onChange={(e) => field.onChange(e.target.value)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </TableCell>
                  <TableCell>
                  <FormField
                      control={form.control}
                      name="zone2"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Zone 2</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Enter your zone 1"
                              {...field}
                              value={field.value || ""}
                              onChange={(e) => field.onChange(e.target.value)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </TableCell>
                  <TableCell>
                  <FormField
                      control={form.control}
                      name="zone3"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Zone 3</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Enter your zone 3"
                              {...field}
                              value={field.value || ""}
                              onChange={(e) => field.onChange(e.target.value)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          <Table className="">
            <TableHeader>
              <TableRow>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.map((row) => (
                <TableRow key={row.id}>
                  <TableCell>
                    <FormField
                      control={form.control}
                      name="zone4"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Zone 4</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Enter your zone 4"
                              {...field}
                              value={field.value || ""}
                              onChange={(e) => field.onChange(e.target.value)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </TableCell>
                  <TableCell>
                    <FormField
                      control={form.control}
                      name="zone5"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Zone 5</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Enter your zone 5"
                              {...field}
                              value={field.value || ""}
                              onChange={(e) => field.onChange(e.target.value)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </TableCell>
                  <TableCell>
                  <FormField
                      control={form.control}
                      name="zone6"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Zone 6</FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              placeholder="Enter your zone 6"
                              {...field}
                              value={field.value || ""}
                              onChange={(e) => field.onChange(e.target.value)}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </form>
    </Form>
  );
};




export default AlertsTable;



