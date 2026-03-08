import banks from '../../data/banks.json';

export const prerender = false;

export async function GET() {
    return new Response(JSON.stringify(banks), {
        status: 200,
        headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        }
    });
}
