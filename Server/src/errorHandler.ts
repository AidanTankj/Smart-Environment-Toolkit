/**
 * Generalized error handler for Supabase queries.
 * @param {Function} queryFn - The Supabase query function to execute.
 * @param {string} errorContext - Context or description of the operation (e.g., "find visitor by ID").
 * @returns {Promise<{ data: any, error: Error | null }>} - Returns data and error.
 */
const handleSupabaseQuery = async <T>(
    queryFn: () => Promise<{ data: T | null; error: Error | null }>,
    errorContext: string
): Promise<{ data: T | null; error: Error | null }> => {
    try {
        // Execute the query function
        const { data, error } = await queryFn();

        // Handle query errors
        if (error) {
            console.error(`Error in ${errorContext}:`, error);
            return { data: null, error: new Error(`Failed to ${errorContext}.`) };
        }

        // Handle case where no data is found
        if (!data) {
            console.log(`No data found for ${errorContext}.`);
            return { data: null, error: null };
        }

        // Return the data
        return { data, error: null };
    } catch (err) {
        // Handle unexpected errors
        console.error(`Unexpected error in ${errorContext}:`, err);
        return { data: null, error: new Error(`An unexpected error occurred during ${errorContext}.`) };
    }
};

export default handleSupabaseQuery;