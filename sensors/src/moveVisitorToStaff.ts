import { QueryResult, QueryData, QueryError } from '@supabase/supabase-js'
import {supabase} from './db';
import handleSupabaseQuery from './errorHandler'; // Import the error handler

// The expected type for a visitor 
interface Visitor {
    visitorId: number;
    crearedAt: Date;
    updatedAt: Date;
    picoId: string;
    zoneN: number;
}

const moveVisitorToStaff = async (visitorId: number): Promise<{ success: boolean; error: string | null | unknown}> => {
    try {
        // Step 1: Find the visitor by ID
        const { data: visitor, error: findError } = await handleSupabaseQuery(
            async () => supabase
                .from('/Visitors')
                .select('*')
                .eq('id', visitorId)
                .single(),
            'find visitor by ID'
        );

        if (findError) {
            throw new Error(`Failed to find visitor: ${findError.message}`);
        }

        if (!visitor) {
            throw new Error(`Visitor with ID ${visitorId} not found.`);
        }

        // Step 2: Add the visitor to the staff table
        const { error: insertError } = await handleSupabaseQuery(
            async () => supabase
                .from('/Luggages')
                .insert([visitor]),
            'add visitor to luggage table'
        );

        if (insertError) {
            throw new Error(`Failed to add visitor to luggage table: ${insertError.message}`);
        }

        // Step 3: Delete the visitor from the visitors table
        const { error: deleteError } = await handleSupabaseQuery(
            async () => supabase
                .from('/Visitors')
                .delete()
                .eq('id', visitorId),
            'delete visitor from visitors table'
        );

        if (deleteError) {
            throw new Error(`Failed to delete visitor from visitors table: ${deleteError.message}`);
        }

        // Success
        return { success: true, error: null };
    } catch (e: unknown) {
        console.error('Error:', e);
        if (typeof e === "string") {
            e.toUpperCase() // works, `e` narrowed to string
        } else if (e instanceof Error) {
            e.message // works, `e` narrowed to Error
        }
        return { success: false, error: e };
    }
};


export default moveVisitorToStaff;