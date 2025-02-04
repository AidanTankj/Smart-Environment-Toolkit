import express, { Request, Response } from 'express';
import { QueryResult, QueryData, QueryError } from '@supabase/supabase-js'
import {supabase} from './db';
import handleSupabaseQuery from './errorHandler'; // Import the error handler

// Define the expected type for a visitor (adjust based on your DB schema)
interface Visitor {
    visitorId: number;
    crearedAt: Date;
    updatedAt: Date;
    picoId: string;
    zoneN: number;
    // Add other fields from your Supabase 'visitors' table as needed
}

const findVisitorById = async (picoId: number): Promise<{ data: Visitor | null; error: Error | null }> => {
    // Validate the visitorId
    if (!picoId || typeof picoId !== 'number') {
        return { data: null, error: new Error('Invalid visitor ID. Please provide a valid number.') };
    }

    // Use the generalized error handler
    const { data, error } = await handleSupabaseQuery<Visitor>(
        async () => supabase.from('/Visitors').select('visitorId, zoneN, updatedAt').eq('id', picoId).single(),
        'find visitor by ID'
    );

    // Return the result
    return { data, error };
};

export default findVisitorById;
