import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://qcslivhtazflpmdhwhff.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFjc2xpdmh0YXpmbHBtZGh3aGZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk2ODk0MDYsImV4cCI6MjA5NTI2NTQwNn0.EWoe9oOcCHCvrKt3jXT88zF3fkWLw1Z0Sva93JKekNc';

export const supabase = createClient(supabaseUrl, supabaseKey);