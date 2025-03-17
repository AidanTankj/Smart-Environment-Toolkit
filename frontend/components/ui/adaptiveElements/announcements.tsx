"use client";
import React, { useEffect, useState } from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../dropdown-menu';
import { Button } from '../button';
import { DEFAULT_CONFIG, useConfig } from '@/lib/config';
import { toast } from 'sonner';
import { ChevronsUpDown } from 'lucide-react';

interface ColorSelectorDropdownProps {
  onEntitySelect: (entity: string) => void;
}

export const AnnouncementsDropdown: React.FC<ColorSelectorDropdownProps> = ({ onEntitySelect }) => {
  const [selectedEntity, setSelectedEntity] = useState<string>("Select Entity"); // Default to the second item of the first array

  const handleEntityChange = (entity: string) => {
    setSelectedEntity(entity);
    onEntitySelect(entity);
  };

  const { config } = useConfig();
  const [loadingTimeout, setLoadingTimeout] = useState(false);

  useEffect(() => {
    if (!config || !config.entityTypes) {
      const timeoutId = setTimeout(() => {
        setLoadingTimeout(true);
      }, 7000);

      return () => clearTimeout(timeoutId);
    }
  }, [config]); // Dependency on config

  useEffect(() => {
    if (loadingTimeout && (!config || !config.entityTypes)) {
      toast.warning('Default configuration loaded.');
    }
  }, [loadingTimeout, config]);

  const entityTypes =
    config && config.entityTypes && !loadingTimeout
      ? config.entityTypes
      : DEFAULT_CONFIG.entityTypes;

  if (!config || (!config.entityTypes && !loadingTimeout)) {
    return <div className="rounded border bg-white text-black p-4 h-14">Loading...</div>;
  }

  return (
    <div>
      <DropdownMenu>      
        <DropdownMenuTrigger asChild>
          <Button className="pl-5" variant="outline">{selectedEntity}<ChevronsUpDown /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            {entityTypes.map((entityString) => (
                <DropdownMenuItem
                    key={entityString.split(",")[1]}
                    onClick={() => handleEntityChange(entityString.split(",")[1])}
                >
                    {entityString.split(",")[1]}
                </DropdownMenuItem>
            ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
