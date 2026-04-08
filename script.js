const SUPABASE_URL = 'https://dupbxtxecjowzawmtkwz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR1YnB4dHhlY2pvd3phd210a3d6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MzU3OTkyMywiZXhwIjoyMDg5MTU1OTIzfQ.H0DFybpSbFOn_EC0wdih9q-Tezwsw3S-8Wwc3J8UWCw'; // Replace with your actual anon key

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

document.addEventListener('DOMContentLoaded', () => {
    const leadForm = document.getElementById('leadForm');
    const formStatus = document.getElementById('formStatus');

    leadForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        formStatus.textContent = 'Envoi en cours...';
        formStatus.style.color = 'blue';

        try {
            // Assurez-vous que le nom de la table est correct dans Supabase (ex: 'leads')
            const { data, error } = await supabase
                .from('leads') // Remplacez 'leads' par le nom de votre table Supabase
                .insert([{ name, email, message }]);

            if (error) {
                throw error;
            }

            formStatus.textContent = 'Merci! Votre message a été envoyé avec succès.';
            formStatus.style.color = 'green';
            leadForm.reset();
        } catch (error) {
            console.error('Erreur lors de l\'envoi du formulaire:', error.message);
            formStatus.textContent = 'Erreur lors de l\'envoi. Veuillez réessayer.';
            formStatus.style.color = 'red';
        }
    });
});
