import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

const supabaseUrl = 'https://lbhlszrssrcetvthbgse.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxiaGxzenJzc3JjZXR2dGhiZ3NlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM1MTg5NzEsImV4cCI6MjA3OTA5NDk3MX0.SXrAsc29b7sgAYqVPpoEPOD5hfPhBSQXOxM9jtzOgBI';

export const supabase = createClient(supabaseUrl, supabaseKey);