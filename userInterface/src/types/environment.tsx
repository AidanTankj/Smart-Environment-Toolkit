export interface Environment {
    id: number;
    name: string;
    map_image_url: string;
    zone_names: string[]; 
    label_pico: boolean;
    entity_types: string[];
    emergency_alerts: Record<string, { color: string; sound: string }>;
    enable_security: boolean;
    qr_code_link: string;
    is_active: boolean;
}
