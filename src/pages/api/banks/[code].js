import banks from '../../../data/banks.json';

export const prerender = false;

export async function GET({ params }) {
    const { code } = params;
    const bank = banks.find(b => b.codigo_banco === code);

    if (bank) {
        return new Response(JSON.stringify(bank), {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            }
        });
    } else {
        return new Response(JSON.stringify({ error: 'Banco no encontrado con el código proporcionado.' }), {
            status: 404,
            headers: {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*'
            }
        });
    }
}
