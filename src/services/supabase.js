import { createClient } from "@supabase/supabase-js";
export const supabaseUrl = "https://nrfnjxtuluhklanjqpjo.supabase.co";
const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5yZm5qeHR1bHVoa2xhbmpxcGpvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg5MDA3OTMsImV4cCI6MjA3NDQ3Njc5M30.gVbdYaS1EbrQXRq6CavKTWQwT59xmmwpGQcRh9fhkFU";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
