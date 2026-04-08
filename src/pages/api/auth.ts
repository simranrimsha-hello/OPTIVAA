import { NextApiRequest, NextApiResponse } from 'next';
import { supabase } from '../../lib/supabase';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
        const { email, password } = req.body;

        const { user, error } = await supabase.auth.signIn({
            email,
            password,
        });

        if (error) {
            return res.status(401).json({ error: error.message });
        }

        return res.status(200).json({ user });
    } else if (req.method === 'DELETE') {
        const { email } = req.body;

        const { error } = await supabase.auth.signOut();

        if (error) {
            return res.status(401).json({ error: error.message });
        }

        return res.status(200).json({ message: 'Successfully logged out' });
    } else {
        res.setHeader('Allow', ['POST', 'DELETE']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}